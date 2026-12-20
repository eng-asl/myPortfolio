"""Builds each board in boards.py: place, autoroute, pour ground, check, export GLB.

Run with KiCad's own Python:
  "<KiCad>/bin/python.exe" scripts/boards/build.py <work folder> <freerouting.jar> [board ...]
"""
import json, os, subprocess, sys
import pcbnew
from boards import BOARDS

KICAD = os.path.dirname(os.path.dirname(sys.executable))
FOOTPRINTS = os.path.join(KICAD, "share", "kicad", "footprints")
CLI = os.path.join(KICAD, "bin", "kicad-cli.exe")
os.environ["KICAD10_3DMODEL_DIR"] = os.path.join(KICAD, "share", "kicad", "3dmodels")
mm = pcbnew.FromMM
at = lambda x, y: pcbnew.VECTOR2I(mm(x), mm(y))


def outline(board, w, h, r):
    def add(kind, *points):
        shape = pcbnew.PCB_SHAPE(board, kind)
        shape.SetLayer(pcbnew.Edge_Cuts)
        shape.SetWidth(mm(0.1))
        if kind == pcbnew.SHAPE_T_SEGMENT:
            shape.SetStart(at(*points[0])); shape.SetEnd(at(*points[1]))
        else:
            shape.SetArcGeometry(*[at(*p) for p in points])
        board.Add(shape)
    k = r * (1 - 2 ** -0.5)
    for a, b in [((r, 0), (w - r, 0)), ((w, r), (w, h - r)), ((w - r, h), (r, h)), ((0, h - r), (0, r))]:
        add(pcbnew.SHAPE_T_SEGMENT, a, b)
    for arc in [((0, r), (k, k), (r, 0)), ((w - r, 0), (w - k, k), (w, r)), ((w, h - r), (w - k, h - k), (w - r, h)), ((r, h), (k, h - k), (0, h - r))]:
        add(pcbnew.SHAPE_T_ARC, *arc)


def silk(board, text, x, y, size):
    item = pcbnew.PCB_TEXT(board)
    item.SetText(text); item.SetPosition(at(x, y)); item.SetLayer(pcbnew.F_SilkS)
    item.SetTextSize(pcbnew.VECTOR2I(mm(size), mm(size))); item.SetTextThickness(mm(size * 0.17))
    board.Add(item)


def place(spec):
    board = pcbnew.BOARD()
    settings = board.GetDesignSettings()
    settings.m_TrackMinWidth = mm(0.15)
    settings.m_NetSettings.GetDefaultNetclass().SetTrackWidth(mm(0.3))
    settings.m_NetSettings.GetDefaultNetclass().SetClearance(mm(0.23))
    outline(board, *spec["size"], spec["radius"])
    nets = {}
    for ref, name, x, y, rotation, value, pads in spec["parts"]:
        library, footprint = name.split(":")
        item = pcbnew.FootprintLoad(os.path.join(FOOTPRINTS, library + ".pretty"), footprint)
        if item is None: raise SystemExit(f"{ref}: no footprint {name}")
        item.SetReference(ref); item.SetValue(value)
        item.SetPosition(at(x, y)); item.SetOrientationDegrees(rotation)
        item.Reference().SetVisible(not ref.startswith("H"))
        board.Add(item)
        wanted = {str(k): v for k, v in pads.items()}
        for pad in item.Pads():
            net = wanted.get(pad.GetNumber())
            if not net: continue
            if net not in nets:
                nets[net] = pcbnew.NETINFO_ITEM(board, net); board.Add(nets[net])
            pad.SetNet(nets[net])
        missing = set(wanted) - {pad.GetNumber() for pad in item.Pads()}
        if missing: raise SystemExit(f"{ref}: no pads {missing}")
    text, x, y = spec["title"]
    silk(board, text, x, y, 2)
    return board, nets


def pour(board, net, w, h):
    for layer in (pcbnew.F_Cu, pcbnew.B_Cu):
        zone = pcbnew.ZONE(board)
        zone.SetLayer(layer); zone.SetNet(net); zone.SetLocalClearance(mm(0.3)); zone.SetMinThickness(mm(0.25))
        shape = zone.Outline(); shape.NewOutline()
        for x, y in [(0.5, 0.5), (w - 0.5, 0.5), (w - 0.5, h - 0.5), (0.5, h - 0.5)]: shape.Append(mm(x), mm(y))
        board.Add(zone)
    pcbnew.ZONE_FILLER(board).Fill(board.Zones())


def build(name, folder, router):
    spec, base = BOARDS[name], os.path.join(folder, name)
    board, nets = place(spec)
    pcb = base + ".kicad_pcb"
    pcbnew.SaveBoard(pcb, board)
    if nets:
        for old in (base + ".dsn", base + ".ses"):
            if os.path.exists(old): os.remove(old)
        board = pcbnew.LoadBoard(pcb)
        pcbnew.ExportSpecctraDSN(board, base + ".dsn")
        subprocess.run(["java", "-jar", router, "-de", base + ".dsn", "-do", base + ".ses", "-mp", "30", "--gui.enabled=false"], cwd=folder, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=400)
        if not pcbnew.ImportSpecctraSES(board, base + ".ses"): raise SystemExit(f"{name}: routing failed")
        pour(board, board.FindNet("GND"), *spec["size"])
        pcbnew.SaveBoard(pcb, board)
    subprocess.run([CLI, "pcb", "drc", "--format", "json", "--severity-error", "-o", base + ".drc.json", pcb], stdout=subprocess.DEVNULL)
    report = json.load(open(base + ".drc.json", encoding="utf-8"))
    kinds = {}
    for item in report["violations"]: kinds[item["type"]] = kinds.get(item["type"], 0) + 1
    print(name, "unrouted:", len(report["unconnected_items"]), "errors:", kinds, flush=True)
    subprocess.run([CLI, "pcb", "export", "glb", "-f", "--subst-models", "--include-tracks", "--include-pads", "--include-silkscreen", "--include-soldermask", "-o", base + ".glb", pcb], stdout=subprocess.DEVNULL)
    print("  glb KB", os.path.getsize(base + ".glb") // 1024, flush=True)


if __name__ == "__main__":
    work, jar, *only = sys.argv[1:]
    os.makedirs(work, exist_ok=True)
    for board_name in only or BOARDS: build(board_name, os.path.abspath(work), os.path.abspath(jar))

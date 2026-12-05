import type { SecurityNoteEntry } from "@/types/security-notes";

export const wifiFundamentalsNote: SecurityNoteEntry = {
  slug: "wifi-fundamentals",
  folderSlug: "wireless",
  folderTitle: "Wireless Security",
  title: "Introduction to Wi-Fi Penetration Testing with Wifit3",
  summary: "Use a wireless lab example to read a network advertisement, interpret a client connection and write a finding you can support.",
  publishedAt: "2026-12-05", updatedAt: "2026-12-05", difficulty: "Foundations", readingTime: 5,
  tags: ["Wi-Fi", "Wireless Security", "Wifit3"], protocolBadge: "Wi-Fi", ports: "Not applicable",
  daemon: "Not applicable", quickFacts: [], diagrams: [], inspectors: {},
  parts: [
    {
      id: "lab-question", shortTitle: "The lab question", title: "Does my phone use the security mode I configured?",
      intro: "Suppose your lab router advertises WPA3, but it also accepts older devices. What evidence would tell you which protection your phone actually used?",
      diagramIds: [], blocks: [
        { type: "paragraph", text: "Use three records from the same test window: the router configuration, the network advertisement seen by Wifit3 and the connection details for your own phone. The first records your intention, the second shows what the router offers, and the third identifies what one client negotiated." },
        { type: "paragraph", text: "Wifit3 is a terminal application that observes Wi-Fi through a supported USB radio adapter. In this example it supplies the over-the-air view. The names and settings below illustrate how to interpret a result." }
      ]
    },
    {
      id: "network-identity", shortTitle: "Network identity", title: "Which access point did the adapter see?",
      intro: "An access point (AP) provides wireless access. Your phone is a station (STA). The AP periodically sends a management frame called a beacon to advertise the network and its capabilities.",
      diagramIds: [], blocks: [
        { type: "comparison-table", id: "wifi-network-record", columns: ["Field", "Example", "How to read it"], rows: [
          { cells: ["Service set identifier (SSID)", "Lab-WiFi", "The network name displayed to users. Multiple access points can share it."] },
          { cells: ["Basic service set identifier (BSSID)", "02:00:00:00:00:01", "The identifier for this particular wireless service set. Match it to the router inventory."] },
          { cells: ["Channel", "36", "The radio channel on which this advertisement was observed."] }
        ] },
        { type: "paragraph", text: "Two radios on the same router can advertise the same SSID on different channels. An unfamiliar BSSID deserves an inventory check. A duplicate name alone is insufficient evidence of an impersonating access point, sometimes called an evil twin." }
      ]
    },
    {
      id: "security-modes", shortTitle: "Security modes", title: "What protection does the network offer?",
      intro: "Wi-Fi Protected Access (WPA) identifies a family of security protocols. Read the generation and the authentication mode together.",
      diagramIds: [], blocks: [
        { type: "comparison-table", id: "wifi-modes", columns: ["Advertised mode", "What it means for a personal network"], rows: [
          { cells: ["WPA2-Personal", "The access point and clients use a pre-shared key (PSK). A weak shared passphrase puts all devices using it at risk."] },
          { cells: ["WPA3-Personal", "Simultaneous Authentication of Equals (SAE) is a password-authenticated exchange designed to resist passive offline password guessing."] },
          { cells: ["WPA2/WPA3 transition", "Both modes are offered. A compatible phone can use WPA3 while another client uses WPA2."] },
          { cells: ["Wired Equivalent Privacy (WEP)", "An obsolete design with weaknesses in how encryption keys are used. A network still offering WEP needs a configuration change."] }
        ] },
        { type: "paragraph", text: "Wi-Fi Protected Setup (WPS) is a separate enrollment feature. A router can advertise WPA2 and also offer WPS. Check the configured enrollment method: a PIN and a physical push-button window have different security properties." }
      ]
    },
    {
      id: "connection", shortTitle: "Client connection", title: "What happens when the phone joins?",
      intro: "On WPA2-Personal, the access point and the phone already share key material before the four-way handshake begins. The exchange confirms possession of that material and establishes keys for this connection.",
      diagramIds: [], blocks: [
        { type: "bullets", items: [
          "The access point and client each contribute a fresh value, called a nonce. Both sides use the shared Pairwise Master Key (PMK), the nonces and their addresses to derive a Pairwise Transient Key (PTK).",
          "The key exchange uses Extensible Authentication Protocol over LAN (EAPOL) frames. Integrity checks help each side validate the exchange. The wireless passphrase itself is never sent in those frames.",
          "A PMK identifier (PMKID) identifies master-key material. Seeing an identifier or handshake record establishes what the adapter observed. Recovering a password would require separate evidence."
        ] },
        { type: "paragraph", text: "Protected Management Frames (PMF) protect certain management messages, including disconnection messages after protection is established. Distinguish an AP advertising PMF capability from a client connection that actually uses it." }
      ]
    },
    {
      id: "interpret-results", shortTitle: "Write the finding", title: "What can you conclude from this example?",
      intro: "Suppose Wifit3 shows that Lab-WiFi advertises both WPA2 and WPA3. The router lists the same BSSID, and its client log identifies SAE for the phone at the time it joined.",
      diagramIds: [], blocks: [
        { type: "paragraph", text: "Finding: the AP offered transition mode, and this phone used WPA3 for the observed connection. If your requirement is WPA3 for every device, the advertised WPA2 option is the configuration gap. The example provides no evidence that anyone forced a downgrade." },
        { type: "paragraph", text: "If the client log is missing and the adapter saw only a beacon, report the advertised modes and leave the phone's negotiated mode unknown. Record the BSSID, timestamp and channel so another reader can check the same observation." }
      ]
    },
    {
      id: "adapter", shortTitle: "Adapter visibility", title: "Why might a connection be missing from the view?",
      intro: "Monitor mode lets a compatible adapter receive nearby wireless frames without joining the network. A radio listening on one channel can miss an exchange on another. A short observation can also miss a phone that connected earlier.",
      diagramIds: [], blocks: [
        { type: "paragraph", text: "Wifit3's project lists supported adapter chipsets and radio bands. Check the hardware revision as well as the product name. In a virtual machine, the guest also needs access to the physical USB adapter. An empty view alone says little about whether the router is online." }
      ]
    }
  ],
  references: [
    { label: "Wifit3 project documentation", href: "https://github.com/derv82/wifit3#supported-hardware", detail: "Supported USB adapters and radio bands." },
    { label: "Apple Platform Security", href: "https://support.apple.com/en-ie/guide/security-pdf/sec8a67fa93d/1/web/1", detail: "Wireless security modes and management frame protection." }
  ]
};

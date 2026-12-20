"use client";

import { ActionBrowser } from "./ActionBrowser";
import { SecurityControlRenderer } from "./SecurityControlRenderer";
import { SecurityMissionNavigator } from "./SecurityMissionNavigator";
import { SecurityProjectImport } from "./SecurityProjectImport";
import { ToolBrowser } from "./ToolBrowser";
import { WorkflowStepRail } from "./WorkflowStepRail";
import styles from "./SecurityMission.module.css";

const STEP_COPY: Record<string, { kicker: string; title: string; body: string }> = {
  scope: {
    kicker: "01 / Safe operating context",
    title: "Where will you run the command?",
    body: "Choose your system and your shell. Use it only on systems you have permission to test.",
  },
  objective: {
    kicker: "02 / Mission outcome",
    title: "What do you want to do?",
    body: "Start from a goal, a tool you know, or a ready workflow.",
  },
  tool: {
    kicker: "03 / Compatible tool",
    title: "Which tool?",
    body: "You see only the tools that can do this goal on your system.",
  },
  action: {
    kicker: "04 / Verified recipe",
    title: "What should the command do?",
    body: "Each choice was checked against the tool's own documentation.",
  },
  target: {
    kicker: "05 / Authorized target",
    title: "What is the target?",
    body: "Type the address of your lab machine. Keep it inside what you are allowed to test.",
  },
  configure: {
    kicker: "06 / Command behavior",
    title: "Which options?",
    body: "Basic shows what you need. More and All add options, and your values stay.",
  },
  review: {
    kicker: "07 / Preflight review",
    title: "Check before you copy",
    body: "Read the target, the options and the warnings once more.",
  },
  generate: {
    kicker: "08 / Local artifacts",
    title: "Copy the command or download it",
    body: "This page only writes the text. It never runs anything.",
  },
};

export function SecurityMissionStepPanel({
  stepId,
  project,
  dispatch,
  controls,
  validation,
  objective,
  tool,
  action,
  workflow,
  compatibleObjectives,
  compatibleTools,
  compatibleActions,
  workflows,
  entryMode,
  recommendation,
  importProject,
  importError,
  importMessage,
}: {
  stepId: string;
  project: any;
  dispatch: React.Dispatch<any>;
  controls: any[];
  validation: { errors: Record<string, string>; warnings: string[] };
  objective: any;
  tool: any;
  action: any;
  workflow: any;
  compatibleObjectives: any[];
  compatibleTools: any[];
  compatibleActions: any[];
  workflows: readonly any[];
  entryMode: "objective" | "tool" | "workflow";
  recommendation: any;
  importProject: (json: string) => boolean;
  importError?: string;
  importMessage?: string;
}) {
  const copy = STEP_COPY[stepId] ?? STEP_COPY.scope;
  let content: React.ReactNode = null;

  if (stepId === "scope") {
    content = (
      <div className={styles.scopeFields}>
        <label>
          <span>Authorization context</span>
          <select
            id="security-authorization-context"
            value={project.authorizationContext}
            onChange={(event) => dispatch({
              type: "set-authorization-context",
              context: event.target.value,
            })}
          >
            <option value="certification-lab">Certification lab</option>
            <option value="personal-lab">Personal or home lab</option>
            <option value="ctf">Capture the Flag environment</option>
            <option value="client-authorized">Client-authorized assessment</option>
          </select>
        </label>
        <label>
          <span>Command platform</span>
          <select
            id="security-platform"
            value={project.platform}
            onChange={(event) => dispatch({
              type: "set-platform",
              platform: event.target.value,
            })}
          >
            <option value="linux">Linux</option>
            <option value="windows">Windows</option>
            <option value="macos">macOS</option>
          </select>
        </label>
        <label>
          <span>Shell format</span>
          <select
            id="security-shell"
            value={project.shell}
            onChange={(event) => dispatch({
              type: "set-shell",
              shell: event.target.value,
            })}
          >
            <option value="bash">Bash / POSIX</option>
            <option value="powershell">PowerShell</option>
            <option value="cmd">Windows CMD</option>
          </select>
        </label>
        <div className={styles.scopeAssurance}>
          <strong>Authorized use only</strong>
          <p>
            This tool creates local command text. It does not scan a target,
            store credentials, or send project data to a server.
          </p>
        </div>
      </div>
    );
  } else if (stepId === "objective") {
    content = (
      <SecurityMissionNavigator
        entryMode={entryMode}
        objectives={compatibleObjectives}
        tools={compatibleTools}
        workflows={workflows}
        platform={project.platform}
        selectedObjectiveId={project.objectiveId}
        selectedToolId={project.toolId}
        selectedWorkflowId={project.workflowId}
        onChooseEntryMode={(mode) => dispatch({
          type: "choose-entry-mode",
          mode,
        })}
        onSelectObjective={(objectiveId) => dispatch({
          type: "choose-objective",
          objectiveId,
        })}
        onSelectTool={(toolId) => dispatch({
          type: "choose-tool",
          toolId,
        })}
        onSelectWorkflow={(workflowId) => dispatch({
          type: "choose-workflow",
          workflowId,
        })}
      />
    );
  } else if (stepId === "tool") {
    content = (
      <ToolBrowser
        tools={compatibleTools}
        selectedId={project.toolId}
        onSelectTool={(toolId) => dispatch({
          type: "choose-tool",
          toolId,
        })}
      />
    );
  } else if (stepId === "action") {
    content = (
      <ActionBrowser
        actions={compatibleActions}
        selectedId={project.actionId}
        recommendation={recommendation}
        onSelectAction={(actionId) => dispatch({
          type: "choose-action",
          actionId,
        })}
      />
    );
  } else if (["target", "configure"].includes(stepId)) {
    content = (
      <>
        {workflow && (
          <WorkflowStepRail
            workflow={workflow}
            activeStepId={project.workflow.activeStepId}
            onSelectStep={(activeStepId) => dispatch({
              type: "set-active-workflow-step",
              activeStepId,
            })}
          />
        )}
        <SecurityControlRenderer
          controls={controls}
          project={project}
          errors={validation.errors}
          onChange={(valuePath, value) => dispatch({
            type: "patch-project-value",
            valuePath,
            value,
          })}
          onFocus={(valuePath) => dispatch({
            type: "set-focused-value-path",
            valuePath,
          })}
        />
      </>
    );
  } else {
    content = (
      <div className={styles.reviewGrid}>
        <article>
          <span>Scope</span>
          <strong>{project.authorizationContext.replaceAll("-", " ")}</strong>
          <small>{project.platform} / {project.shell}</small>
        </article>
        <article>
          <span>Objective</span>
          <strong>{objective?.title ?? "Workflow objective"}</strong>
          <small>{objective?.technicalTerm}</small>
        </article>
        <article>
          <span>{workflow ? "Workflow" : "Command"}</span>
          <strong>{workflow?.title ?? action?.title ?? "Not selected"}</strong>
          <small>{tool?.name ?? `${workflow?.steps?.length ?? 0} steps`}</small>
        </article>
        <article>
          <span>Validation</span>
          <strong>
            {Object.keys(validation.errors).length === 0
              ? "Ready"
              : `${Object.keys(validation.errors).length} corrections`}
          </strong>
          <small>{validation.warnings.length} warnings</small>
        </article>
        <SecurityProjectImport
          importError={importError}
          importMessage={importMessage}
          onImport={importProject}
        />
      </div>
    );
  }

  return (
    <div className={styles.stepPanel}>
      <header className={styles.stepHeader}>
        <span>{copy.kicker}</span>
        <h2>{copy.title}</h2>
        <p>{copy.body}</p>
      </header>
      {content}
    </div>
  );
}

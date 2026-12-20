/*
  WRITING SAMPLES
  Add a sample as another object in `items`. Block types:
    { t: "h", text }   { t: "p", text }   { t: "ul", items: [] }   { t: "ol", items: [] }
    { t: "note", text }   { t: "table", head: [], rows: [[]] }

  This sample is a FICTIONAL example (made-up company and process), so it is safe to publish.

  If you ever add a sample from real work, set `approved: false` on it first. A sample
  with approved:false stays hidden on any public website and only shows on localhost, with a
  warning. Set it to true only when you are sure you are allowed to show it.
*/
window.SITE = window.SITE || {};
window.SITE.samples = {
  approved: true,
  title: "A sample of my writing.",
  lede: "An example procedure for a fictional company, written for this portfolio. It shows how I structure a procedure: purpose, scope, definitions, roles, steps and records.",
  items: [
    {
      id: "fault",
      title: "Equipment Fault Reporting Procedure",
      meta: "Fictional example. Example Co., version 1.0.",
      control: {
        company: "Example Co.",
        code: "OPS-MNT-004",
        version: "1.0",
        fields: [["Document no.", "OPS-MNT-004"], ["Version", "1.0"], ["Owner", "Maintenance Planner"], ["Status", "Issued"]],
        revisions: [["1.0", "20 Dec 2026", "First issue.", "R. Laman"]],
      },
      blocks: [
        { t: "h", text: "1. Purpose" },
        { t: "p", text: "This procedure describes how technicians report an equipment fault so that it is recorded, prioritised and fixed quickly, and so the same fault can be traced later." },

        { t: "h", text: "2. Scope" },
        { t: "p", text: "It applies to all production equipment at the Example Co. plant, and to every technician, shift supervisor and maintenance planner." },
        { t: "p", text: "It does not cover injuries or safety incidents. Report those under the Incident Reporting Procedure." },

        { t: "h", text: "3. Definitions" },
        { t: "table", head: ["Term", "Meaning"], rows: [
          ["Fault", "Any condition in which equipment does not work as intended."],
          ["Priority 1 (Stop)", "The equipment cannot run, or running it is unsafe."],
          ["Priority 2 (Degraded)", "The equipment runs, but with reduced output or quality."],
          ["Priority 3 (Minor)", "The equipment works but needs attention. Output is not affected."],
          ["Fault ticket", "The record of the fault in the maintenance system."],
        ]},

        { t: "flow", title: "How to choose a priority", desc: "Decision flow: if the equipment is unsafe or cannot run, it is priority 1. Otherwise, if output or quality is reduced, it is priority 2. Otherwise it is priority 3.",
          questions: ["Unsafe, or unable to run?", "Output or quality reduced?"],
          yes: ["Priority 1 (Stop)", "Priority 2 (Degraded)"], end: "Priority 3 (Minor)" },

        { t: "h", text: "4. Roles and responsibilities" },
        { t: "table", head: ["Role", "Responsibility"], rows: [
          ["Technician", "Reports the fault, makes the equipment safe, and gives accurate details."],
          ["Shift supervisor", "Confirms the priority and decides whether production continues."],
          ["Maintenance planner", "Assigns the ticket and tracks it until it is closed."],
          ["Maintenance technician", "Diagnoses and repairs the fault, and records the work done."],
        ]},

        { t: "h", text: "5. Procedure" },
        { t: "ol", items: [
          "Technician: Stop the equipment if it is unsafe to run. Follow the lock-out steps for that equipment if they apply.",
          "Technician: Tell the shift supervisor straight away.",
          "Technician: Create a fault ticket. Include the equipment ID, what happened, when it happened, and any error code or message.",
          "Shift supervisor: Confirm the priority (1, 2 or 3) within 15 minutes of the report.",
          "Maintenance planner: Assign the ticket to a maintenance technician. Assign priority 1 tickets immediately.",
          "Maintenance technician: Diagnose and repair the fault. Record the cause and the work done in the ticket.",
          "Technician: Check that the equipment works as intended, then confirm this in the ticket.",
          "Maintenance planner: Close the ticket after the technician confirms.",
        ]},
        { t: "note", text: "Note: If you are not sure of the priority, report it as priority 1. The shift supervisor will confirm it." },

        { t: "h", text: "6. Records" },
        { t: "p", text: "The fault ticket is the official record of the fault. Keep it in the maintenance system for at least three years." },

      ],
    },
  ],
  shows: [
    ["Every step names who does it.", "A roles table comes first, and each step starts with the role that carries it out, so nobody has to guess whose job it is."],
    ["One action per step, starting with a verb.", "Steps are short and in order, with the details a person needs (what to include in the ticket, how fast to act)."],
    ["Terms are defined once.", "Fault, priority levels and fault ticket are defined before the procedure and used the same way throughout."],
    ["It says what is out of scope.", "Injuries and safety incidents are sent to a different procedure, so this one stays focused."],
    ["It handles the unsure case.", "A note tells the reader what to do when they cannot decide the priority."],
    ["It is controlled like a real document.", "A header shows the company and document number, a control box shows version, owner and status, and the revision history records every change. Each page is numbered."],
    ["It uses a diagram where a diagram is clearer.", "Choosing a priority is a decision, so it is drawn as a short flowchart instead of explained in a paragraph."],
  ],
};

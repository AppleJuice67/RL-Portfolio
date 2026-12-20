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
      id: "laptop",
      title: "New Employee Laptop Setup Procedure",
      meta: "Fictional example. Example Co., version 1.0.",
      control: {
        company: "Example Co.",
        code: "OPS-IT-012",
        version: "1.0",
        fields: [["Document no.", "OPS-IT-012"], ["Version", "1.0"], ["Owner", "IT Support Lead"], ["Status", "Issued"]],
        revisions: [["1.0", "20 Dec 2026", "First issue.", "R. Laman"]],
      },
      blocks: [
        { t: "h", text: "1. Purpose" },
        { t: "p", text: "This procedure describes how IT support prepares a laptop for a new employee so that it is secure, ready to use on the first day, and recorded for later support." },

        { t: "h", text: "2. Scope" },
        { t: "p", text: "It applies to every company laptop issued to a new employee, and to the IT support technicians, line managers and employees involved." },
        { t: "p", text: "It does not cover phones or shared computers. Use the Mobile Device Procedure for those." },

        { t: "h", text: "3. Definitions" },
        { t: "table", head: ["Term", "Meaning"], rows: [
          ["Standard image", "The approved operating system and basic software that every laptop receives."],
          ["Specialist software", "Software that only some roles need, such as design or engineering tools."],
          ["Asset tag", "The unique label on the laptop, used to find its record."],
          ["Setup ticket", "The record of the request and the setup work in the support system."],
        ]},

        { t: "flow", title: "How to choose the setup path", desc: "Decision flow: if the employee works remotely, use the remote setup. Otherwise, if the role needs specialist software, use the specialist setup. Otherwise use the standard setup.",
          questions: ["Does the employee work remotely?", "Does the role need specialist software?"],
          yes: ["Remote setup", "Specialist setup"], end: "Standard setup" },

        { t: "h", text: "4. Roles and responsibilities" },
        { t: "table", head: ["Role", "Responsibility"], rows: [
          ["Line manager", "Submits the request and states the role and start date."],
          ["IT support technician", "Prepares the laptop, records the work and hands it over."],
          ["IT support lead", "Approves specialist software and reviews completed tickets."],
          ["Employee", "Signs in, changes the temporary password and confirms the laptop works."],
        ]},

        { t: "h", text: "5. Procedure" },
        { t: "ol", items: [
          "Line manager: Submit a setup request at least five working days before the start date. Include the employee name, role and work location.",
          "IT support technician: Create a setup ticket and attach the asset tag of the laptop.",
          "IT support technician: Install the standard image.",
          "IT support technician: Choose the setup path and install anything it requires (see 3. Definitions and the flowchart).",
          "IT support technician: Create the employee account with a temporary password. Set the account to require a new password at first sign-in.",
          "IT support technician: Sign in once as the new employee and check that email, the network and printing work.",
          "IT support technician: Hand over the laptop and the temporary password separately. Record the date in the ticket.",
          "Employee: Sign in, set a new password and confirm in the ticket that the laptop works.",
          "IT support lead: Review the ticket and close it.",
        ]},
        { t: "note", text: "Note: If you are not sure which setup path applies, ask the line manager before you install anything." },

        { t: "h", text: "6. Records" },
        { t: "p", text: "The setup ticket is the official record of the setup. Keep it in the support system for at least three years." },

      ],
    },
  ],
  shows: [
    ["Every step names who does it.", "A roles table comes first, and each step starts with the role that carries it out, so nobody has to guess whose job it is."],
    ["One action per step, starting with a verb.", "Steps are short and in order, with the details a person needs (what to include in the request, when to submit it)."],
    ["Terms are defined once.", "Standard image, specialist software, asset tag and setup ticket are defined before the procedure and used the same way throughout."],
    ["It says what is out of scope.", "Phones and shared computers are sent to a different procedure, so this one stays focused."],
    ["It handles the unsure case.", "A note tells the reader what to do when they cannot tell which setup path applies."],
    ["It is controlled like a real document.", "A header shows the company and document number, a control box shows version, owner and status, and the revision history records every change. Each page is numbered."],
    ["It uses a diagram where a diagram is clearer.", "Choosing a setup path is a decision, so it is drawn as a short flowchart instead of explained in a paragraph."],
  ],
};

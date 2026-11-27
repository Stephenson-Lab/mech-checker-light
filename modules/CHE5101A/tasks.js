// Edit these 10 entries.
// answersSmiles can contain multiple acceptable products.
window.TASKS = {
  1: {
  title: "How to Use Mech-Checker - Practice: Draw benzoic acid",
  formula: "C7H6O2",
  requireStereo: false,
  prompt: `How to Use Mech-Checker

Mech-Checker is a formative self-assessment tool designed to support practice questions in which the answer is a chemical structure.

The tool was originally developed by Dr Stephenson to check students’ answers to mechanism questions, hence the name Mech-Checker. It may also be used for other structure-based questions (e.g. spectroscopy or reaction outcome problems).

Read the question prompt carefully in the content block above. Based on the information provided, draw your proposed structure in the editor.

When you are satisfied with your answer:

Click “Check” to receive automated feedback.

Click “Clear” to remove the feedback message (this does not delete your structure).

The tool evaluates your response against the expected answer for the task, checking molecular formula, bonding connectivity, and stereochemistry (where required).

You may attempt the activity multiple times. This tool is intended for formative practice only.`,
  answersSmiles: ["O=C(O)c1ccccc1"]
},
  2: { title: "CHE-5101A - Q1", formula: "This field is defunct - now generated from smiles", requireStereo: false, prompt: "Draw the missing structure in the Blackboard question", answersSmiles: ["Oc1ccccc1"] },
  3: { title: "CHE-5101A - Q2", formula: "This field is defunct - now generated from smiles", requireStereo: false, prompt: "Draw the missing structure in the Blackboard question", answersSmiles: ["[O-]C=c1cccc[cH+]1"] },
  4: { title: "CHE-5101A - Q3", formula: "This field is defunct - now generated from smiles", requireStereo: false, prompt: "Redraw the structure with your added bond requested in the Blackboard question?", answersSmiles: ["CCc2cc([C@H](C)O)c1cc[nH]c1c2"] },
  5: { title: "CHE-5101A - Q4", formula: "This field is defunct - now generated from smiles", requireStereo: true, prompt: "Draw the missing structure in the Blackboard question", answersSmiles: ["CC/C=C\\c1ccccc1"] },
};

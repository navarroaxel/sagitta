"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type Language = "es" | "en";

const STORAGE_KEY = "sagitta-language";
const STORE_EVENT = "sagitta:language-change";

const EN = {
  "language.switch_aria": "Switch to Spanish",

  "app.title": "Internal Force Diagrams",
  "app.reset": "Reset",
  "app.export_svg": "Export SVG",
  "tb.history": "History",
  "tb.undo": "Undo",
  "tb.redo": "Redo",
  "tb.export": "Export",
  "tb.view": "View",
  "tb.scale": "Scale",
  "app.export_png": "Export PNG",
  "app.share": "Share",
  "app.share_copied": "Link copied!",
  "app.share_title": "Copy a link to this model",
  "app.error_unstable":
    "⚠ Unstable or singular model — check supports and connectivity. Diagrams cannot be computed.",

  "controls.show": "Show:",
  "controls.reactions": "Reactions",
  "controls.loads": "Loads",
  "controls.values": "Values",
  "controls.grid": "Grid",
  "controls.member_labels": "Members",
  "controls.dimensions": "Dimensions",
  "controls.scale": "Scale:",

  "preset.examples": "Examples ▾",
  "preset.cat_beams": "Beams",
  "preset.cat_frames": "Frames",
  "preset.cat_trusses": "Trusses",
  "preset.simply_supported": "Simply Supported Beam",
  "preset.cantilever": "Cantilever",
  "preset.portal_fixed": "Portal Frame (fixed)",
  "preset.three_hinged": "Three-Hinged Frame",
  "preset.two_bay": "Two-Bay Portal",
  "preset.portico_reticulado": "Frame + Truss",
  "preset.reticulado_r2": "Simple Truss",
  "preset.portico_r3": "Frame w/ Hinge",
  "preset.l_frame_hinge": "L-Frame w/ Hinge",
  "preset.l_frame_overhang": "L-Frame w/ Overhang",
  "preset.two_column_portal": "Two-Column Portal",
  "preset.truss_wall": "Wall Truss",
  "preset.truss_cantilever": "Cantilever Truss",
  "preset.truss_tower": "Tower Truss",
  "preset.truss_triangular": "Triangular Truss",
  "preset.truss_three_panel": "Three-Panel Triangle Truss",
  "preset.symmetric_truss": "Symmetric Truss",
  "preset.fixed_beam_hinge_overhang": "Fixed Beam w/ Hinge & Overhang",
  "preset.fixed_beam_udl_hinge": "Fixed Beam (UDL + Hinge)",
  "preset.t_frame_fixed": "T-Frame (fixed base)",
  "preset.symmetric_two_bay": "Symmetric Two-Bay Portal",
  "preset.portal_moment": "Portal w/ Moment",
  "preset.z_frame": "Z-Frame (ceiling roller)",
  "preset.l_frame_hinge_inclined": "L-Frame w/ Hinge (inclined load)",
  "preset.asymmetric_portal_overhang": "Asymmetric Portal w/ Overhang",
  "preset.wall_truss_two_panel": "Wall Truss (2 panels)",
  "preset.beam_ipb300_check": "Beam IPB 300 (check)",
  "preset.truss_cable_beam": "Truss + cable + beam (sizing)",
  "preset.truss_cable_beam_ipb260": "Truss + cable + beam IPB 260 (check and sizing)",
  "preset.truss_two_triangles": "Truss with roller + pin (sizing IPB)",

  "forces.member": "Member",
  "forces.state": "State",
  "forces.tension": "Tension",
  "forces.compression": "Compression",
  "forces.zero": "Zero",

  "results.unavailable": "Solve the model to see the results.",
  "results.section.member_forces": "Member forces",
  "results.section.reactions": "Support reactions",
  "results.section.displacements": "Nodal displacements",
  "results.section.equilibrium": "Equilibrium check",
  "results.node": "Node",
  "results.column.q": "Q",
  "results.column.m": "M",
  "results.rx": "Rx",
  "results.ry": "Ry",
  "results.m": "M",
  "results.ux": "ux (mm)",
  "results.uy": "uy (mm)",
  "results.theta": "θ (rad)",
  "results.tip.node": "Node identifier",
  "results.tip.ux": "Horizontal displacement (global X), in millimetres",
  "results.tip.uy": "Vertical displacement (global Y), in millimetres",
  "results.tip.theta": "Node rotation, in radians",
  "results.peak_at": "peak at x =",
  "results.eq_fx": "ΣFx",
  "results.eq_fy": "ΣFy",
  "results.eq_m": "ΣM",
  "results.eq_ok": "≈ 0 ✓",
  "results.eq_fail": "≠ 0 ✗",

  "editor.tab.nodes": "nodes",
  "editor.tab.members": "members",
  "editor.tab.loads": "loads",
  "editor.tab.material": "material",
  "editor.tab.results": "results",

  "editor.nodes.id": "ID",
  "editor.nodes.x": "x",
  "editor.nodes.y": "y",
  "editor.nodes.support": "Support",
  "editor.nodes.support_free": "Free",
  "editor.nodes.support_pinned": "Pinned",
  "editor.nodes.support_fixed": "Fixed",
  "editor.nodes.support_roller_v": "Roller (V)",
  "editor.nodes.support_roller_h": "Roller (H)",
  "editor.nodes.add": "+ Add node",

  "editor.members.id": "ID",
  "editor.members.from": "From",
  "editor.members.to": "To",
  "editor.members.hinge_i": "Hinge i",
  "editor.members.hinge_j": "Hinge j",
  "editor.members.add": "+ Add member",

  "editor.loads.force_unit": "Force unit:",
  "editor.loads.type_nodal": "Nodal",
  "editor.loads.type_mpoint": "Member point",
  "editor.loads.type_mudl": "Member UDL",
  "editor.loads.node": "Node",
  "editor.loads.fx": "fx",
  "editor.loads.fy": "fy",
  "editor.loads.moment": "m (moment)",
  "editor.loads.member": "Member",
  "editor.loads.dist": "dist (from n1)",
  "editor.loads.gx": "gx (global)",
  "editor.loads.gy": "gy (global)",
  "editor.loads.remove": "✕ remove",
  "editor.loads.add": "+ Add load",

  "editor.members.section": "Section",
  "editor.members.self_weight": "Own wt",
  "editor.members.self_weight_hint":
    "Add the member's own weight (profile kg/m) as a distributed load; needs a profile or a size",
  "editor.section.none": "— (analysis only)",
  "editor.section.cable": "Cable",
  "editor.section.size": "Size (lightest that passes)",
  "editor.section.verify": "Check profile",
  "editor.material.sigma_adm": "σ adm",
  "editor.material.sigma_note":
    "Used by the Results tab for members with a section (check a profile, size one, or size a cable). Forces in kg and lengths in m give kg/cm²; E is then in kg/m² (steel: 2.1e10).",
  "checks.title": "Verification and sizing",
  "checks.self_weight": "Own weight added to the supports and the members (the beam itself is verified / sized for the loads alone)",
  "checks.d_min_long": "Minimum cable diameter",
  "checks.d_adopted": "adopt",
  "checks.deflection": "Max deflection f (bending of the member alone, relative to the chord between its ends)",
  "checks.no_sigma": "Set σ adm in the Material tab to run the checks.",
  "checks.member": "Member",
  "checks.profile": "Profile",
  "checks.result": "Result",
  "checks.pass": "✓ passes",
  "checks.fail": "✗ does not pass",
  "checks.lightest": "Lightest that passes",
  "checks.none": "none in the table",
  "checks.unloaded": "no load: any profile",
  "checks.cable": "Cable",
  "checks.cable_bending":
    "carries bending or shear: it is not a cable (give it hinges at both ends)",
  "checks.not_converged":
    "The own-weight iteration did not settle: the picks may be out of date.",
  "checks.note_hyperstatic":
    "Forces are those of the current model; in a hyperstatic structure they change once the profile is applied, so check again after assigning it.",
  "editor.section.aria": "Section of member",
  "checks.not_tension": "not in tension: a cable cannot take compression",
  "checks.note_buckling":
    "σ = N/A + M/W is checked; members in compression must also stay below Euler's buckling load P_cr = π²·E·Iy/L² (pinned ends, weak axis, safety coefficient 1).",

  "editor.material.note":
    "Material properties only affect indeterminate frames. For determinate structures the results are independent of E, A, I.",

  "theme.label": "Theme:",

  "settings.title": "Settings",
  "settings.section.colors": "Colors",
  "settings.section.diagrams": "Diagrams",
  "settings.section.interface": "Interface",
  "settings.reset": "Restore defaults",
  "settings.high_contrast": "High contrast",
  "settings.section.preferences": "Preferences",
  "settings.remember_work": "Remember my work",
  "settings.show_load_units": "Load units on canvas",
  "settings.snap": "Grid snap (m)",
  "settings.on": "On",
  "settings.off": "Off",
  "settings.language": "Language",
  "settings.theme": "Theme",
  "settings.color.loads": "Loads",
  "settings.color.reactions": "Reactions",
  "settings.color.members": "Members / bars",
  "settings.color.nodes": "Nodes",
  "settings.color.labels": "Labels",
  "settings.color.grid": "Grid",
  "settings.color.dimensions": "Dimension lines",
  "settings.color.background": "Background",
  "settings.color.n_tension": "N — tension",
  "settings.color.n_compression": "N — compression",
  "settings.color.shear": "Shear (Q)",
  "settings.color.moment": "Moment (M)",

  "settings.sign_convention": "Sign convention",
  "settings.sign_convention.argentina": "Argentina",
  "settings.sign_convention.international": "International",

  "github.aria": "View source on GitHub",

  "footer.description":
    "An interactive simulator built as a teaching aid for the Stability course at UTN – FRBA.",
  "footer.also": "Explore more:",
  "footer.relax_teaser": "Electric field & relaxation method",
  "footer.kinelab_teaser": "Circular motion kinematics & dynamics",
  "footer.resonara_teaser": "RLC circuits in AC",

  "nav.guides": "Guides",

  "f3d.title": "3D Internal Forces and Section Cut",
  "f3d.link": "3D Internal Forces and Section Cut",
  "f3d.reset": "Reset",
  "f3d.peak": "Largest |σ|: bar {member} ({profile}), {pct} % of σ adm — {where}",
  "f3d.peak.node_fixed": "at the fixed support {node}",
  "f3d.peak.node_pinned": "at the support {node}",
  "f3d.peak.node_free": "at joint {node}",
  "f3d.peak.inside": "inside the bar, {dist} m from {node} (not at a node: look for the interior maximum)",
  "f3d.peak.constant": "the same along the whole bar",
  "f3d.fullscreen.enter": "Full screen",
  "f3d.fullscreen.exit": "Exit full screen",
  "f3d.panel.hide": "Hide the nodes / members / loads panel",
  "f3d.panel.show": "Show the nodes / members / loads panel",
  "f3d.example.t_frame": "#1 3D T-frame (fixed)",
  "f3d.example.t_frame_kg": "#2 3D T-frame (fixed)",
  "f3d.example.t_frame_qy": "#3 3D T-frame (fixed)",
  "f3d.example.frame_right_beam": "#4 3D frame (fixed)",
  "f3d.example.frame_overhang": "#5 3D frame (fixed) · σ max inside the bar",
  "f3d.example.l_torsion": "#8 L space frame (torsion)",
  "f3d.example.eccentric_tension": "#7 Eccentric tension on IPN 300 (P_z,max)",
  "f3d.example.cantilever_kg": "#6 Cantilever IPN 320 (max length)",
  "f3d.example.column_kg": "#9 3D column (fixed)",
  "f3d.example.column_overhang": "#10 3D column with overhang on IPN 200 (P max)",
  "f3d.example.column_q_p": "#11 3D column fixed, q + P (kN)",
  "f3d.diagram": "Diagram:",
  "f3d.diagram_none": "None",
  "f3d.note":
    "Oblique view: x right, z up, y toward the viewer (global axes, the course's left-handed triad). Local triad of each member: z along the member (down or to the left), x out of the plane, y to the right (columns) or down (beams). Moments are drawn on the tension side.",
  "f3d.nodes.z": "z",
  "f3d.material.note":
    "E, G in {u}/m², A in m², Ix/Iy/J in m⁴. Local axes: z along the member, x out of the plane, y in the section; Ix is the inertia about x (bending in the y-z plane), Iy about y.",
  "f3d.error":
    "⚠ Unstable, singular or malformed 3D model — check supports, members and loads. Diagrams cannot be computed.",
  "f3d.results.peaks": "Peak internal forces",
  "f3d.members.profile": "Profile",
  "f3d.members.profile_none": "— (material tab)",
  "f3d.face": "Face",
  "f3d.face.auto": "Auto",
  "f3d.face.1": "Face 1",
  "f3d.face.2": "Face 2",
  "f3d.face.local": "(local)",
  "f3d.face.disagree":
    "The larger moment would go against the strong axis on the other face, but the lower |σ|max wins (large N, or the maxima of {M}_x and {M}_y at different sections).",
  "f3d.face.noconv": "The automatic face did not settle in 3 iterations: the last solution is shown.",
  "f3d.members.rotate_title":
    "The strong axis bends the member in the x-z plane instead of the y-z plane",
  "f3d.material.sigma_adm": "σ adm ({u}/cm²)",
  "f3d.results.stress": "Normal stress",
  "f3d.results.profile": "Profile",
  "f3d.results.sigma_max": "σ max ({u}/cm²)",
  "f3d.results.ratio": "σ/σ adm",
  "f3d.results.no_profile":
    "Assign an IPN/IPB profile to a member (members tab) to check its stress.",
  "f3d.results.stress_note":
    "σ = N/A + Mx·y/Ix + My·x/Iy at the most stressed corner of the section (Mx, My > 0 tension the +y, +x fibres). Assumes {u} and m. Profiles: CIRSOC tables (IPN, IPB).",
  "f3d.view.stress_colors": "Color by σ/σ adm",
  "f3d.view.local_axes": "Local axes",
  "f3d.loads.from": "from (m)",
  "f3d.loads.to": "to (m)",
  "f3d.cut.check": "Check at the critical corner",
  "f3d.cut.toggle": "Section cut",
  "f3d.cut.title": "Section cut",
  "f3d.cut.member": "Member",
  "f3d.cut.aria_member": "cut member",
  "f3d.cut.aria_member_fs": "cut member (full screen)",
  "f3d.cut.aria_pos": "cut position",
  "f3d.cut.aria_pos_fs": "cut position (full screen)",
  "f3d.cut.peak": "Go to σ max",
  "f3d.cut.no_profile":
    "Assign an IPN/IPB profile to a member (members tab) to see its section cut.",
  "f3d.cut.view_note":
    "Section seen from outside the face of the part that is kept (z towards the viewer; the axes are drawn on the figure). The 'Z' diagrams are σ from N, Mx and My; the corner values are their sum. Fillets are not drawn.",
  "f3d.cut.view": "Axes of the cut",
  "f3d.cut.view_auto": "Auto (by face)",
  "f3d.cut.view_yx": "y right, x up (as in #9)",
  "f3d.cut.view_xy": "x left, y up (as in #11)",
  "f3d.cut.neutral": "neutral axis",
  "f3d.cut.reaction": "Reaction at",
  "f3d.cut.point_load": "Load",
  "f3d.cut.joint_load": "Load received at",
  "f3d.cut.local": "section axes (local)",
  "f3d.cut.neutral_short": "N.A.",
  "f3d.cut.uniform": "Uniform σ",
  "f3d.cut.uniform_why": "Only N acts here (no bending): there is no neutral axis.",
  "f3d.cut.uniform_zero": "σ = 0 at this cut",
  "f3d.cut.uniform_zero_why": "N, Mx and My are zero here, so there is no normal stress (shear and torque, if any, do not produce σ).",
  "f3d.cut.critical": "most stressed corner",
  "f3d.cut.resultant": "Resultant diagram (N + Mx + My)",
  "f3d.cut.smax": "σ max",
  "f3d.cut.smin": "σ min",
  "f3d.cut.tension": "tension fibres",
  "f3d.cut.compression": "compression fibres",
  "f3d.cut.prism_note":
    "The whole member in 3D (z runs into the page, up and to the right; z = 0 is the front end). The sides are painted with σ at every z, so you see how it varies along the member; the plate that slides with the slider is the cut. Blue: distributed load; red: point load on the free end of the member, or (at a joint at the z = 0 end) what the rest of the structure hands to the member there; purple: support reaction — only those between the z = 0 end and the cut, which is the part the internal forces balance (the applied load shared with other members at a joint is not listed itself) — in the section's own axes (the axial part is drawn along z). Darker = larger |σ| (scaled by the member's largest); the ring marks the most stressed corner of the cut.",
  "f3d.cut.forces": "Forces at the cut",
  "f3d.cut.corner": "Corner",
  "learn.link": "Tangent Method: sketch N, Q, M diagrams by hand",
  "learn.title": "Tangent Method (Mohr's Theorems)",
  "learn.step": "Step",
  "learn.of": "of",
  "learn.prev": "← Previous",
  "learn.next": "Next →",
  "learn.preset.two_bay": "Two-Bay Portal",
  "learn.preset.l_frame_hinge": "L-Frame (Hinge)",
  "learn.preset.l_frame_overhang": "L-Frame (Overhang)",
  "learn.preset.frame_truss": "Frame + Truss",
  "learn.step.0.title": "The structural model",
  "learn.step.0.desc":
    "We start by identifying the nodes, members, supports and loads. Each node has coordinates and boundary conditions; each member connects two nodes and carries internal forces N, Q and M.",
  "learn.step.1.title": "Support reactions",
  "learn.step.1.desc":
    "Applying global equilibrium (ΣFx = 0, ΣFy = 0, ΣM = 0) we calculate the reactions at the supports. For statically indeterminate structures the stiffness method is used — the simulator solves it automatically.",
  "learn.step.2.title": "Shear diagram (Q)",
  "learn.step.2.desc":
    "The shear diagram is obtained by integrating the transverse loads along each member: dQ/dx = −q. At a concentrated force there is a sudden jump equal to the magnitude of that force.",
  "learn.step.3.title": "Bending moment diagram (M)",
  "learn.step.3.desc":
    "The moment diagram is obtained by integrating the shear: dM/dx = Q. Where Q = 0, M has a local maximum or minimum. At hinges (moment releases), M is always zero.",
  "learn.step.tangent.title": "The 1m trick — tangent directions",
  "learn.step.tangent.desc":
    "To draw the tangent to the M curve at the end of a distributed load WITHOUT integrating: advance 1m along the member axis and mark the Q value on the moment scale — that point defines the tangent direction. The units work out: Q [kN] × 1 [m] = [kN·m], directly on the moment scale. Do this from both ends A and B to get two tangent lines.",
  "learn.step.polo.title": "The pole and bisections",
  "learn.step.polo.desc":
    "The two tangents (from A and from B) intersect at the POLE P — the control point of the parabola. To find intermediate points: mark the midpoint of A→P and the midpoint of P→B; the midpoint of those two segments lies ON the parabola. Repeat for each sub-interval until you have enough points. The M diagram shown is exactly the parabola built this way.",
  "learn.step.4.title": "Theorem I — Slope change",
  "learn.step.4.desc":
    "The change in slope of the elastic curve between two points A and B equals the area of the M/EI diagram between them. Zones with large M contribute most to the rotation change.",
  "learn.step.5.title": "Theorem II — Full picture",
  "learn.step.5.desc":
    "The tangential deviation of B from the tangent at A equals the first moment of the M/EI area about B. With both theorems we can find rotations and deflections at any point in the structure.",

  "quiz.link": "Quiz",
  "prof.link": "Steel profiles",
  "cas.link": "Casio programs",
  "ecc.link": "Compound bending: eccentric load",
  "cut.link": "Section Cut",
  "cut.kicker": "Oblique compound bending · section cut",
  "cut.title": "Where the compressed fibres are",
  "cut.lead": "The section-cut diagram is built from three things: the sign of σ at each corner, the neutral axis (E.N.) and the side of the E.N. where σ is negative. This page explains the idea and goes through the steps in the order you do them on paper, including which face of the profile to use, with the base of a clamped column as the worked example.",
  "cut.s1.kicker": "Step 1",
  "cut.s1.title": "Choose the cut and the part to study",
  "cut.s1.p1": "Cutting a member leaves two parts, and you can study either one. Take the part with fewer loads and no supports, usually the one with a free end, so you do not need the reactions. If both are equally simple, take the part between z = 0 and the cut.",
  "cut.s1.b1": "The part between z = 0 and the cut: N, Qx, Qy, T, Mx and My are the forces on its +z face and balance every load and reaction on that part.",
  "cut.s1.b2": "The part from the cut to the other end: N, Mx and My come out the same, because they are defined by what they do to the fibres (tension, tension on +y, tension on +x). Only the shears and the torque are read on the face you chose, and they do not enter σ.",
  "cut.s1.p2": "Whichever part you take the result must be the same, so working both is a good check of your free body.",
  "cut.fig1.a": "Part A: z from 0 to the cut. The free body we study.",
  "cut.fig1.b": "Part B: from the cut to the other end.",
  "cut.fig1.cut": "cut at z",
  "cut.fig1.load": "loads on part A",
  "cut.fig1.face": "N, Q, M act on the +z face",
  "cut.fig1.support": "support",
  "cut.fig1.aria": "A column cut in two parts: part A above the cut, part B below, with z running down from the top",
  "cut.s2.kicker": "Step 2",
  "cut.s2.title": "Get N, Mx and My on the cut, in the local triad",
  "cut.s2.tri.p": "The cut uses the local triad of the member, not the global axes. Express every load and moment in it before you add them up. It is the course's triad: left-handed, and independent of how the member's nodes are ordered.",
  "cut.s2.tri.z": "z along the member: down for a column, to the left for a horizontal member. z = 0 is the end from which z grows: the top of a column, the right end of a horizontal member.",
  "cut.s2.tri.x": "x out of the plane: for a frame in the x–z plane it is −Y of the global axes. The global Y is drawn toward the viewer, so x points away from the viewer.",
  "cut.s2.tri.y": "y in the plane of the frame: to the right for a column and down for a beam.",
  "cut.s2.tri.note": "Draw the section seen from outside the face of the part you keep, so z comes towards you, and draw the I always upright, as in the table. The axes depend on the face of the profile (step 3): with face 1, x goes to the left and y up; with face 2, y goes to the right and x up. In the column of the example below, z goes down, x = −Y and y = +X, so a 300 kg force toward +Y is a force along −x of the cut.",
  "cut.s2.p1": "Draw the free body of the part you chose, with the loads and reactions that act on it. Then:",
  "cut.s2.n": "N: add the loads along the member axis. If they push the part toward the cut, N is negative (compression). If they pull it away, N is positive (tension).",
  "cut.s2.m": "Mx and My: imagine the part clamped at the cut. Each load tries to bend it, and the fibres on the side the load pushes toward are compressed while the opposite ones are in tension. The moment is the load times its lever arm to the centroid of the cut. Mx is positive when it tensions +y, My when it tensions +x.",
  "cut.s2.example": "Example: a 3 m column clamped at the base, with a 3 m beam on top (1 m to the left and 2 m to the right of the column), q = 200 kg/m over the whole beam and P = 300 kg at the joint toward +Y. Cut at the base and take the part above it. N: the beam weighs 200·3 = 600 kg and pushes toward the cut, so N = −600 kg. Mx: the right arm weighs 200·2 = 400 kg at 1 m and the left arm 200·1 = 200 kg at 0.5 m, so the net moment is 400 − 100 = 300 kg·m, which compresses the +y fibres: Mx = −300 kg·m. My: P pushes toward −x with a 3 m lever, so My = 300·3 = 900 kg·m, compressing −x and tensioning +x: My is positive.",
  "cut.s2.units": "Units: the solver prints moments in kg·m. Multiply by 100 to get kg·cm, because A, Ix and Iy of the table are in cm.",
  "cut.f.kicker": "Step 3",
  "cut.f.title": "Choose face 1 or face 2 of the profile",
  "cut.f.p1": "The profile can be placed two ways. Face 1: the X axis against the strong axis of the profile, so Ix is the large moment of inertia of the table and the depth runs along Y. Face 2: the profile turned, so the X axis falls on the weak axis: Ix and Iy swap, and so do the half sides.",
  "cut.f.b1": "Mx bends about the X axis, so it is resisted by Ix, and My is resisted by Iy. Face 1 gives the large inertia to Mx and face 2 gives it to My.",
  "cut.f.b2": "Rule of thumb: put the larger moment against the strong axis. Face 1 if |Mx| is the larger one, face 2 if |My| is.",
  "cut.f.b3": "The rule is not a proof: N and the shape of the section also count. Compute |σ|_max on both faces and keep the lower one. The simulator below does it for you.",
  "cut.f.p2": "Example, base of the column: My = 900 kg·m is the larger moment. Face 1 puts the weak Iy = 318 cm⁴ against it and gives |σ|_max = 1 924 kg/cm², which fails σ_adm = 1 400. Face 2 puts the strong Iy = 864 cm⁴ against it and gives 1 209 kg/cm², which passes. That is why the exercise uses the profile turned.",
  "cut.fig3.f1": "Face 1: X on the strong axis",
  "cut.fig3.f2": "Face 2: profile turned",
  "cut.fig3.strong": "strong",
  "cut.fig3.weak": "weak",
  "cut.fig3.cap": "The same IPB 120, always drawn upright as in the table, seen from outside the face you keep (z towards you). What the face changes is where the axes go: face 1, X to the left and Y up; face 2, Y to the right and X up. Mx bends about the X axis and is resisted by Ix; My is resisted by Iy. Turning the profile swaps which of the two is the strong one.",
  "cut.fig3.aria": "Two drawings of the upright I section with the X and Y axes: face 1 with X to the left and Y up, face 2 with the profile turned, Y to the right and X up",
  "cut.g.kicker": "Step 4",
  "cut.g.title": "Know which fibres each effect compresses",
  "cut.g.p1": "Before adding anything, decide where each effect compresses on its own. A fibre is compressed when its σ is negative, and each effect gives a sign that depends only on where the fibre is:",
  "cut.g.n": "N: the same sign over the whole section. N < 0 compresses every fibre and N > 0 tensions every fibre.",
  "cut.g.mx": "Mx: the sign depends on y. Mx > 0 tensions the +y fibres and compresses the −y ones; Mx < 0 does the opposite. The line y = 0 separates them.",
  "cut.g.my": "My: the sign depends on x. My > 0 tensions the +x fibres and compresses the −x ones; My < 0 does the opposite. The line x = 0 separates them.",
  "cut.g.p2": "Sketch each effect as a half-section, like the three small figures in the next step. Then take each corner and add the three signs: where all three compress, that corner is the most compressed, and where all three tension it is the most in tension. When they disagree, the larger value decides, and the next steps give you the numbers. In the example column N < 0, Mx < 0 and My > 0, so the fibre (−x, +y) is compressed by all three.",
  "cut.face.label": "Face of the profile",
  "cut.face.1": "Face 1 (X on the strong axis)",
  "cut.face.2": "Face 2 (profile turned)",
  "cut.face.1.short": "face 1",
  "cut.face.2.short": "face 2",
  "cut.face.compare": "|σ|_max:",
  "cut.face.tie": "same",
  "cut.s3.kicker": "Step 5",
  "cut.s3.title": "Add the three effects, corner by corner",
  "cut.s3.p1": "Now give each corner its number: add the three effects. The sign of the sum tells you whether the corner is compressed (red) or in tension (green). Change the values, switch the face, and watch the three small figures and the large one; on paper, do the same with one small sketch per effect.",
  "cut.s3.p2": "The section is doubly symmetric, so the largest |σ| is always at one of the four corners of its bounding rectangle. The critical corner is the one with the largest absolute value, and its sign says whether it is a tension or a compression corner.",
  "cut.s4.kicker": "Step 6",
  "cut.s4.title": "Find the neutral axis",
  "cut.s4.p1": "The E.N. is the line where σ = 0. It is a straight line, so two points are enough. Set σ = 0 once with y = 0 and once with x = 0:",
  "cut.s4.p2": "Join both points and extend the line to the border of the section. With the numbers of the base of the column:",
  "cut.s4.b1": "If My = 0 or Mx = 0 the E.N. is parallel to the X or the Y axis, and one of the two points does not exist.",
  "cut.s4.b2": "If N = 0 the E.N. goes through the centroid and both points are the origin. Use the slope instead: y = −(My/Iy)/(Mx/Ix)·x.",
  "cut.s4.b3": "The E.N. is not the axis of the moment. With oblique bending, or with N ≠ 0, it is tilted and shifted from the centroid. The larger N is compared with the moments, the farther it moves away.",
  "cut.en.example": "Neutral axis, base of the example column",
  "cut.s5.kicker": "Step 7",
  "cut.s5.title": "Mark the compressed zone",
  "cut.s5.p1": "The E.N. splits the section into two zones, one in tension and one in compression. Two ways to know which is which, and they must agree with the signs of step 4:",
  "cut.s5.b1": "The centroid. At the origin σ = N/A. If N is negative, the side of the E.N. that contains the centroid is compressed. If N is positive, it is in tension.",
  "cut.s5.b2": "A corner. Evaluate σ at a corner: negative means it is in the compressed zone. The most compressed fibre is the corner farthest from the E.N. on that side, because σ grows in proportion to the distance to the E.N.",
  "cut.s5.b4": "On the exam drawing: shade the compressed zone, mark the corner with the most negative σ with a ring, and write its value.",
  "cut.s5.p2": "In the base of the example column the most compressed corner is (−6; +6): the −x fibres are compressed by My, the +y fibres by Mx, and N adds a little. That is σ = −1 208.7 kg/cm², the largest in absolute value, so it governs the check against 1 400 kg/cm².",
  "cut.s8.kicker": "Step 8",
  "cut.s8.title": "Draw the resultant diagram of the cut",
  "cut.s8.p1": "You now have the E.N. and σ at the four corners. The resultant diagram shows σ in the plane of the section, tilted with the E.N. It is built in five moves:",
  "cut.s8.1": "Draw the section and the E.N. through it.",
  "cut.s8.2": "Find the two extreme fibres: the corners with the largest and the smallest σ. They are the corners farthest from the E.N., one on each side of it.",
  "cut.s8.3": "Through each of them draw a line parallel to the E.N. σ is the same along each parallel, because it only changes in the direction perpendicular to the E.N.",
  "cut.s8.4": "Draw the baseline perpendicular to the E.N., away from the section, so that it crosses both parallels and the E.N. Its three crossings are σ_max, σ_min and σ = 0.",
  "cut.s8.5": "Along each parallel plot the ordinate from the baseline, proportional to σ: take the larger of |σ_max| and |σ_min| to a convenient length and scale the other. Positive ordinates point away from the section and negative ones fold back toward it. Join the tips with the point where the E.N. crosses the baseline: you get a triangle in tension and one in compression, each with its circled sign.",
  "cut.s8.p2": "Write σ_max and σ_min at the ends of the baseline. If σ has the same sign on the whole section the E.N. falls outside it and you get one trapezoid instead of two triangles; if σ is the same everywhere (only N) there is no E.N. and no diagram: write ‘σ uniform’.",
  "cut.res.smax": "σ_max",
  "cut.res.smin": "σ_min",
  "cut.res.baseline": "base ⟂ E.N.",
  "cut.res.cap": "The two lines through the extreme corners are parallel to the E.N.; the baseline is perpendicular to it, and the ordinates run along the parallels. The diagram follows the values and the face of step 5: change them there.",
  "cut.res.zero": "σ = 0 over the whole cut: there is no E.N. and no diagram to draw.",
  "cut.res.uniform": "σ is uniform (only N): there is no E.N. and no diagram. Write ‘σ uniform’.",
  "cut.res.aria": "Resultant diagram: the section, the neutral axis, two parallels through the extreme corners and a perpendicular baseline with a tension and a compression triangle",
  "cut.s6.kicker": "Whole procedure",
  "cut.s6.title": "Building the complete section cut",
  "cut.full.1": "Pick the member, the position z of the cut and the part to study (step 1).",
  "cut.full.2": "Draw the free body of that part, write its loads in the member's local triad and get N, Mx and My (step 2). Write the moments in kg·cm.",
  "cut.full.3": "Choose face 1 or face 2 of the profile: compute |σ|_max on both and keep the lower one, which puts the larger moment against the strong axis (step 3).",
  "cut.full.4": "Write the section data for that face: profile, A, Ix, Iy and the half sides x_max and y_max. Face 2 swaps Ix with Iy and the two half sides.",
  "cut.full.5": "Decide which fibres each effect compresses from the signs of N, Mx and My (step 4).",
  "cut.full.6": "Compute σ of each effect at the four corners: N/A, Mx·y/Ix and My·x/Iy (step 5).",
  "cut.full.7": "Add them in each corner, write the four σ and mark the circled + or − of each one. The largest |σ| is the critical corner.",
  "cut.full.8": "Find the two points of the E.N. (step 6), draw the line through the section and label it E.N.",
  "cut.full.9": "Shade the compressed zone and the tension zone (step 7). Check with the centroid: σ = N/A tells which side contains it.",
  "cut.full.10": "Draw the resultant diagram: parallels to the E.N. through the extreme fibres, a baseline perpendicular to the E.N., ordinates along the parallels, σ_max and σ_min at the ends (step 8).",
  "cut.full.11": "Compare |σ|_max with σ_adm and write the ratio and the verdict.",
  "cut.s6.note": "This check covers the normal stress only. Shear and torsion stresses are not included.",
  "cut.err.title": "Where it usually goes wrong",
  "cut.err.1": "Pairing Mx with x and My with y. It is the other way around: Mx multiplies y and My multiplies x.",
  "cut.err.2": "Using Ix and Iy of the wrong face: face 1 has the strong axis along X, and face 2 (the profile turned) swaps Ix with Iy.",
  "cut.err.3": "Forgetting the factor 100 when going from kg·m to kg·cm. σ comes out a hundred times too small and the E.N. falls far outside the section.",
  "cut.err.4": "Deciding the compressed side from the moment alone. What counts is the sum of the signs of N, Mx and My at that fibre.",
  "cut.err.5": "Using the global axes instead of the member's local triad. A load toward +Y is along −x in the column of the example, so it tensions the +x fibres.",
  "cut.sim.aria": "Section with tension and compression zones and the neutral axis",
  "cut.sim.section": "IPB 120 · half sides 6 cm",
  "cut.case.p2": "Example column",
  "cut.case.n": "Only N",
  "cut.case.mx": "Only Mx",
  "cut.case.my": "Only My",
  "cut.case.oblique": "Oblique bending, N = 0",
  "cut.leg.tension": "σ > 0, tension",
  "cut.leg.compression": "σ < 0, compression",
  "cut.leg.en": "neutral axis (σ = 0)",
  "cut.leg.critical": "critical corner",
  "cut.en.short": "E.N.",
  "cut.read.critical": "Critical corner",
  "cut.read.in_comp": "compression",
  "cut.read.in_tens": "tension",
  "cut.read.max_tens": "Largest tension",
  "cut.read.max_comp": "Largest compression",
  "cut.read.centroid_on": "The centroid is on the E.N.",
  "cut.read.centroid_comp": "The centroid is on the compressed side (N/A < 0).",
  "cut.read.centroid_tens": "The centroid is on the tension side (N/A > 0).",
  "cut.read.zero": "σ = 0 over the whole cut: there is no E.N.",
  "cut.read.uniform_comp": "σ is uniform and negative: the whole section is compressed and there is no E.N.",
  "cut.read.uniform_tens": "σ is uniform and positive: the whole section is in tension and there is no E.N.",
  "cut.eff.n": "σ from N",
  "cut.eff.mx": "σ from Mx",
  "cut.eff.my": "σ from My",
  "cut.eff.none": "Zero: no effect.",
  "cut.eff.n.comp": "Whole section compressed.",
  "cut.eff.n.tens": "Whole section in tension.",
  "cut.eff.mx.top": "Compresses the y > 0 side.",
  "cut.eff.mx.bottom": "Compresses the y < 0 side.",
  "cut.eff.my.right": "Compresses the x > 0 side.",
  "cut.eff.my.left": "Compresses the x < 0 side.",
  "cut.tbl.corner": "Corner (x; y) cm",
  "ecc.title": "Eccentric axial load on a profile (oblique compound bending)",
  "ecc.intro":
    "A load P_z along the member axis, applied e_x (perpendicular to the web) and e_y (parallel to the web) off the centroid, equals N = P_z plus the moments M_x = P_z·e_y and M_y = P_z·e_x. σ = N/A + M_x·y/I_x + M_y·x/I_y.",
  "ecc.inputs": "Data",
  "ecc.intro_rot":
    "A load P_z along the member axis, applied e_x (parallel to the web, horizontal) and e_y (perpendicular to the web, vertical) off the centroid, equals N = P_z plus the moments M_x = P_z·e_y and M_y = P_z·e_x. σ = N/A + M_x·y/I_x + M_y·x/I_y.",
  "ecc.rotated": "Rotated (web horizontal)",
  "ecc.p": "P_z (kN, + tension)",
  "ecc.ex": "e_x (cm), ⟂ web",
  "ecc.ey": "e_y (cm), ∥ web",
  "ecc.ex_rot": "e_x (cm), ∥ web",
  "ecc.ey_rot": "e_y (cm), ⟂ web",
  "ecc.sigma_adm": "σ adm (kN/cm²)",
  "ecc.reduction": "Reduction to the centroid",
  "ecc.corners": "Stress at the corners (kN/cm²)",
  "ecc.corner": "Corner",
  "ecc.pmax": "Maximum load",
  "ecc.check": "Check at the given P_z",
  "ecc.neutral": "neutral axis",
  "ecc.tension": "tension",
  "ecc.compression": "compression",
  "ecc.section_note":
    "Section seen from the free end: ⊙ tension points toward the viewer, ⊗ compression away from it.",
  "ecc.outside":
    "The load point lies outside the section (beyond half its extent along x or y): it is applied through a bracket or rigid plate. Only the moments P·e matter.",
  "prof.profile": "Profile",
  "prof.title": "Steel profiles (IPN / IPB)",
  "prof.search": "Search: 200, ipb 300, ipn…",
  "prof.all": "All",
  "prof.min_label": "Minimum required",
  "prof.count": "profiles",
  "prof.none": "No profile matches.",
  "prof.hint":
    "Click a row to see the section and copy values. Click a column header to sort. Use the minimums to find the lightest profile that meets Ix, Sx or A.",
  "prof.copied": "Copied",
  "prof.copy": "Click to copy",
  "prof.grp.geometry": "Geometry",
  "prof.grp.section": "Section & torsion",
  "prof.grp.x": "Strong axis X-X",
  "prof.grp.y": "Weak axis Y-Y",
  "prof.lightest": "Smallest area first",
  "prof.detail": "Selected profile",
  "prof.leg.title": "Legend",
  "prof.leg.A": "= Gross cross-sectional area.",
  "prof.leg.w": "= Weight per metre of length (A · 7850 kg/m³).",
  "prof.leg.I": "= Moment of inertia of the section about the principal axes.",
  "prof.leg.r": "= Radius of gyration",
  "prof.leg.S": "= Elastic section modulus.",
  "prof.leg.Q": "= Static moment of half the section.",
  "prof.leg.Z": "= Plastic section modulus.",
  "prof.leg.J": "= Torsion constant.",
  "prof.leg.d": "total depth",
  "prof.leg.bf": "flange width",
  "prof.leg.tf": "flange thickness",
  "prof.leg.tw": "web thickness",
  "prof.leg.hw": "clear web height",
  "prof.leg.r1": "root fillet radius",
  "prof.leg.r2": "flange-toe radius",
  "prof.leg.strong": "strong axis",
  "prof.leg.weak": "weak axis",
  "prof.tab.rolled": "Rolled profiles",
  "prof.tab.chs": "Circular tubes",
  "prof.tab.shs": "Square tubes",
  "prof.tab.rhs": "Rectangular tubes",
  "prof.tab.shapes": "Basic shapes",
  "prof.shapes.note": "Area, centroid and moments of inertia of the basic shapes (the course's table). Axes X, Y through O as drawn; X_g, Y_g through the centroid G. Lengths in any unit: the results come out in that unit (², ⁴).",
  "prof.shapes.pick": "Shape",
  "prof.shapes.dims": "Dimensions",
  "prof.shapes.alpha_hint": "α is the half-angle, in degrees (0–180).",
  "prof.shapes.invalid": "Check the dimensions (all positive; ring: r < R; sector: α up to 180°).",
  "prof.shapes.g_cg": "Centroid and area",
  "prof.shapes.g_o": "About the axes X, Y through O",
  "prof.shapes.g_g": "About the centroidal axes X_g, Y_g",
  "prof.shapes.formula": "Formula",
  "prof.shapes.value": "Value",
  "prof.shape.square": "Square",
  "prof.shape.rectangle": "Rectangle",
  "prof.shape.right_triangle": "Right triangle",
  "prof.shape.isosceles_triangle": "Isosceles triangle",
  "prof.shape.rhombus": "Rhombus",
  "prof.shape.trapezoid": "Trapezoid",
  "prof.shape.hexagon": "Regular hexagon",
  "prof.shape.circle": "Circle",
  "prof.shape.semicircle": "Semicircle",
  "prof.shape.quarter_circle": "Quarter circle",
  "prof.shape.sector": "Circular sector",
  "prof.shape.ring": "Circular ring",
  "prof.tube.H": "outer depth",
  "prof.tube.search": "Search: 168 6.35, 100…",
  "prof.tube.title": "Steel tubes (IRAM-IAS U 500-218 / 2592)",
  "prof.tube.D": "outer diameter",
  "prof.tube.B": "outer width",
  "prof.tube.t": "wall thickness",
  "prof.tube.R": "outer corner radius = 2.00 t",
  "prof.tube.g": "weight per metre",
  "prof.tube.A": "= Gross cross-sectional area.",
  "prof.tube.I": "= Moment of inertia.",
  "prof.tube.S": "= Elastic section modulus.",
  "prof.tube.r": "= Radius of gyration",
  "prof.tube.Z": "= Plastic section modulus.",
  "prof.tube.J": "= Torsion constant.",
  "prof.tube.C": "= Torsional constant (2·A·t, A enclosed by the mid-line).",
  "prof.tube.units":
    "Units: mm for dimensions · cm² · kg/m · cm⁴ · cm³ · cm. Circular rows are computed from D and t; square and rectangular rows are transcribed from the table (rectangular: Ix, Sx, rx, Zx about X-X, depth H).",
  "prof.units":
    "Units: mm for dimensions · cm² · cm³ · cm · cm⁴. X-X is the strong axis.",
  "quiz.title": "True/False Exam — Statics",
  "quiz.check": "Check",
  "quiz.reset": "Reset",
  "quiz.score": "Score",
  "quiz.correct": "Correct",
  "quiz.incorrect": "Incorrect",
  "quiz.unanswered": "Unanswered",
  "quiz.correctAnswer": "Correct answer:",
  "quiz.true": "True",
  "quiz.false": "False",
  "quiz.more.title": "More theory exams",
  "quiz.more.claude": "1st partial practice — Statics",
  "quiz.more.parcial": "Estabilidad — 1st partial (Jul 7, 2026)",
  "parcial.title": "True/False Exam — Stability (partial)",

  "claudeQuiz.link": "Estabilidad theory",
  "claudeQuiz.title": "Estabilidad — Theory exam (T/F & multiple choice)",
  "claudeQuiz.intro":
    "49 True/False and multiple-choice questions covering force systems, supports & DOF, kinematic chains, and trusses — with immediate grading and explanations.",
  "claudeQuiz.topic.axil": "Axial load",
  "claudeQuiz.topic.flexion": "Bending",
  "claudeQuiz.topic.corte": "Shear",
  "claudeQuiz.topic.tension": "State of stress",
  "claudeQuiz.topic.materiales": "Materials",
  "claudeQuiz.topic.superficies": "Plane areas",
  "claudeQuiz.topic.flecha": "Deflection",
  "claudeQuiz.topic.pandeo": "Buckling",
  "quiz.more.materials": "2nd partial practice — Strength of Materials",
  "mq.title": "Strength of materials — multiple choice (39 Q)",
  "mq.intro":
    "39 multiple-choice questions on the guides: axial load, bending, shear, state of stress, material properties, plane areas, deflection and buckling — graded instantly, with justified answers.",
  "quiz.more.pt": "Estabilidad — 2nd partial (Nov 24, 2026)",
  "pt.title": "2nd partial (Nov 24, 2026) — multiple choice (25 Q)",
  "pt.intro":
    "The 25 questions of the course's multiple-choice theory form, in Spanish as written, with immediate grading and justified answers. The answer key is ours (the form has none): check it against your notes.",
  "pt.marked": "answered",
  "pt.correct": "correct",
  "pt.reset": "Reset",
  "quiz.more.sim": "2nd partial mock — multiple choice",
  "sim.title": "2nd partial mock — multiple choice (25 Q)",
  "sim.intro":
    "25 new questions built like the professor's form (same order of topics, 4 options, theory only: definitions, formulas and concepts), in Spanish, with immediate grading and justified answers. Written by us from the guides, so it is a practice, not the real exam.",
  "claudeQuiz.filter.all": "All",
  "claudeQuiz.filter.unanswered": "Unanswered only",
  "claudeQuiz.empty": "No questions match this filter.",
  "claudeQuiz.topic.fuerzas": "Force systems",
  "claudeQuiz.topic.vinculos": "Supports & DOF",
  "claudeQuiz.topic.cadenas": "Kinematic chains",
  "claudeQuiz.topic.reticulados": "Trusses",
  "claudeQuiz.type.vf": "True / False",
  "claudeQuiz.type.mc": "Multiple choice",
  "claudeQuiz.answered": "answered",
  "claudeQuiz.correct": "correct",
  "claudeQuiz.verdict.ok": "Correct",
  "claudeQuiz.verdict.no": "Incorrect",
  "claudeQuiz.shuffle": "Shuffle",
  "claudeQuiz.reset": "Reset",
  "claudeQuiz.result.great": "Solid — ready for the theory part.",
  "claudeQuiz.result.ok": "On track — review the misses and retry.",
  "claudeQuiz.result.low": "Review the weak topics and retry.",

  // ── Characteristic internal forces (N/Q/M) ──
  "esf.link": "Internal forces",
  "esf.title": "Characteristic (internal) forces",
  "esf.lead":
    "The three internal forces — axial, shear and bending moment — that appear when a member in equilibrium is cut, their signs, and how to draw their diagrams.",

  "esf.s1.kicker": "01 — Definition",
  "esf.s1.title": "What are internal forces?",
  "esf.s1.p1":
    "They are the three kinds of action that arise inside a beam or member, also called internal reactions. If we take a member in equilibrium under any system of forces — applied and reactive — and cut it at an arbitrary point, equilibrium is lost.",
  "esf.s1.p2":
    "Equilibrium is restored if the resultant of the forces that came from the removed portion acts on the face of the section. Decomposing that resultant gives the three characteristic forces.",

  "esf.s2.kicker": "02 — Local triad",
  "esf.s2.title": "The member’s axis system",
  "esf.s2.p1":
    "Each member has its own local triad, defined from the member’s start node i toward its end node j:",
  "esf.s2.x":
    "the member axis, from i to j — the direction of the axial force.",
  "esf.s2.y":
    "perpendicular to the axis, rotated 90° counter-clockwise from x′ — the direction of the shear.",
  "esf.s2.z":
    "out of the plane; the positive sense of the moment is measured about this axis (clockwise positive).",
  "esf.s2.p2":
    "The signs of N, Q and M are defined relative to this triad — that is why the same force may read with a different sign depending on how the member is oriented.",

  "esf.s3.kicker": "03 — The three forces",
  "esf.s3.title": "Axial, shear and bending moment",
  "esf.s3.intro":
    "Each force is the projection (or, for the moment, the static moment) of the resultant of all the external forces — applied and reactive — acting to the left of the section, taken with their sign; or of those acting to the right, taken with the sign reversed.",
  "esf.s3.n.name": "Axial force — N (𝔑)",
  "esf.s3.n.def":
    "Projection onto the member axis of the resultant of the external forces on one side of the section.",
  "esf.s3.n.sign":
    "Negative if it tends to shorten or compress the member; positive in tension.",
  "esf.s3.q.name": "Shear force — Q (Ω)",
  "esf.s3.q.def":
    "Projection onto the section of the resultant of the external forces perpendicular to the axis acting on one side of the section.",
  "esf.s3.q.sign":
    "Negative if the force’s sense coincides with the positive y′ axis; positive otherwise.",
  "esf.s3.m.name": "Bending moment — M (𝔐)",
  "esf.s3.m.def":
    "Static moment, about the section’s centroid, of the resultant of the external forces acting on one side of the section.",
  "esf.s3.m.sign":
    "Negative if the sense of rotation is counter-clockwise; positive if clockwise.",
  "esf.s3.cap.n": "N > 0: tension",
  "esf.s3.cap.q": "Q > 0: positive shear",
  "esf.s3.cap.m": "M > 0: clockwise (positive)",
  "esf.s3.n": "lengthens the member",
  "esf.s3.q": "shear on the section",
  "esf.s3.m": "sagging",

  "esf.s4.kicker": "04 — The diagrams",
  "esf.s4.title": "How they are built",
  "esf.s4.p1":
    "A reference axis is taken for each force and, in correspondence with every section, segments are laid off perpendicular to it that — at a chosen scale — represent the values of N, Q and M. The locus of all those points is the diagram of N, Q or M.",
  "esf.s4.p2":
    "In this simulator the diagrams use the Argentina (UTN) convention by default: a negative value is drawn to the left of columns and above beams, and the bending moment is drawn on the tension fibre, continuous across joints.",

  "esf.s5.kicker": "05 — Analytical procedure",
  "esf.s5.title": "Step by step",
  "esf.s5.step1.t": "Supports",
  "esf.s5.step1.d":
    "Analyse the support conditions and determine whether the structure can be solved.",
  "esf.s5.step2.t": "Free-body diagram",
  "esf.s5.step2.d": "Draw the free-body diagram.",
  "esf.s5.step3.t": "Equilibrium equations",
  "esf.s5.step3.d": "Write the three (or more) equilibrium equations.",
  "esf.s5.step4.t": "Reactions",
  "esf.s5.step4.d": "Solve the system and find the support reactions.",
  "esf.s5.step5.t": "Key points",
  "esf.s5.step5.d":
    "Identify the structure’s key points and build the table of values.",
  "esf.s5.step6.t": "Traverse and plot",
  "esf.s5.step6.d":
    "Traverse the structure computing the forces and plot them to scale.",

  "esf.s6.kicker": "06 — Worked example",
  "esf.s6.title": "L-frame, fixed at the base",
  "esf.s6.p1":
    "Column A–B of 3 m, beam B–C of 4 m, a fixed support at A and a load P = 10 kN downward at the free tip C. This is where the local triad shines: the column has no obvious ‘up’.",
  "esf.s6.reac.cap":
    "Reactions at the fixed support. The load is 4 m from the column axis — hence the 40 kN·m moment.",
  "esf.s6.cut.t": "The cut, member by member",
  "esf.s6.cut.p":
    "Beam B→C (x′ to the right). Cut at distance s and isolate the right piece, which only carries the load P at C:",
  "esf.s6.cut.cap":
    "The load tensions the top fibre of the beam (M < 0, hogging). In the column the same reasoning gives N = −10 (compression), Q = 0 and M = −40 constant, because the load is always 4 m from the axis.",
  "esf.s6.diag.t": "The three diagrams",
  "esf.s6.diag.n": "Normal. Column in compression (−10 kN); beam with N = 0.",
  "esf.s6.diag.q": "Shear. Constant +10 kN in the beam; zero in the column.",
  "esf.s6.diag.m":
    "Bending. −40 kN·m constant in the column, linear to 0 at the tip. Continuous at joint B.",
  "esf.s6.th.bar": "Member",
  "esf.s6.th.axis": "Triad x′",
  "esf.s6.th.state": "Axial state",
  "esf.s6.bar.col": "A→B (column)",
  "esf.s6.bar.beam": "B→C (beam)",
  "esf.s6.axis.up": "upward",
  "esf.s6.axis.right": "to the right",
  "esf.state.compression": "Compression",
  "esf.state.zero": "Zero",

  "esf.footer":
    "Definitions and procedure follow the UTN FRBA course notes; the simulator’s diagrams use the Argentina convention.",

  "flx.link":
    "Bending: normal stress and neutral axis",
  "flx.title":
    "Bending (flexión)",
  "flx.lead":
    "Simple bending, straight and oblique: where the formula σ = {M}·{y} / {J}_x comes from, what the neutral axis is, and how to use it to verify and size a section. Based on the course notes (AMS 2020).",
  "flx.s1.kicker":
    "01 — Definition",
  "flx.s1.title":
    "Simple bending",
  "flx.s1.p1":
    "Simple bending is the loading for which the reduction to the centroid of the section, of the forces acting on both sides of it, is limited to two couples normal to the plane of the section, with or without shear. With no shear it is called pure bending; otherwise, bending and shear.",
  "flx.s1.p2":
    "The bending plane is the plane in which the bending couples act, and the line of forces is its trace on the plane of the section.",
  "flx.s1.normal":
    "The line of forces coincides with one of the principal axes of inertia of the section: simple normal (straight) bending.",
  "flx.s1.oblique":
    "The line of forces makes an angle α with that axis: simple oblique bending.",
  "flx.s1.figa":
    "The section with its principal axes {x} and {y} and the line of forces (red). In normal bending the line of forces lies on a principal axis (α = 0); in oblique bending it is turned an angle α from it, as drawn here from the axis {y}.",
  "flx.s2.kicker":
    "02 — Review",
  "flx.s2.title":
    "Principal axes of inertia",
  "flx.s2.p1":
    "Among all the pairs of axes through a point, the moments of inertia of a section reach their maximum and minimum about two perpendicular axes: the principal axes of inertia. The product of inertia about them is zero, and the corresponding moments are the principal moments of inertia.",
  "flx.s2.p2":
    "When the two principal moments are different, that orthogonal pair is unique. When they are equal (a circle, a square) every orthogonal pair through the centroid is principal.",
  "flx.s2.fig":
    "An IPB 200 as an example. Its two axes of symmetry, {x} and {y}, are principal axes of inertia ({J}_xy = 0). The moments are different, {J}_x = 5 700 cm⁴ (the strong axis, {J}_max) and {J}_y = 2 000 cm⁴ (the weak one, {J}_min), so this orthogonal pair is the only principal one.",
  "flx.s3.kicker":
    "03 — Straight bending",
  "flx.s3.title":
    "When a bar works in straight bending",
  "flx.s3.intro":
    "A bar assumed horizontal works in straight bending when:",
  "flx.s3.a":
    "The axis of the bar is straight or has a small curvature.",
  "flx.s3.b":
    "The bar has a vertical plane of symmetry α.",
  "flx.s3.c":
    "The loads {P}_i act perpendicular to the axis of the bar and lie in the plane α.",
  "flx.s3.note":
    "Plane α is the plane of forces (of bending) and the axis {y}–{y} is the axis of symmetry of the piece, hence a principal axis of inertia: it can be the one with {J}_max or the one with {J}_min.",
  "flx.s3.fig":
    "A bar in straight bending, as in the notes’ sketch: its vertical plane of symmetry α (shaded) contains the geometric axis of the bar, the symmetry axis {y} of the section and the loads {P}_i, which are perpendicular to the axis. The bending couple {M} acts in that plane.",
  "flx.s3.fig.plane":
    "plane α",
  "flx.s3.fig.sym":
    "symmetry axis of the section",
  "flx.s3.fig.axis":
    "geometric axis",
  "flx.s4.kicker":
    "04 — Deformation",
  "flx.s4.title":
    "The neutral axis",
  "flx.s4.p1":
    "The longitudinal axis of the piece bends under the system of forces {P}_i. The sections CD and EF, originally a rectangle, form a trapezoid once loaded: the distance CE gets shorter and DF gets longer. The upper part has been compressed and the lower part has been put in tension.",
  "flx.s4.p2":
    "So between the two extreme fibres there is a middle fibre that has not been deformed and therefore carries no stress: the neutral axis (N.A.) of the piece.",
  "flx.s4.fig":
    "Before and after bending: the top fibre shortens (compression), the bottom fibre lengthens (tension), and the neutral axis keeps its length.",
  "flx.s4.fig.tension":
    "tension",
  "flx.s4.fig.compression":
    "compression",
  "flx.s4.fig.na":
    "N.A.",
  "flx.s5.kicker":
    "05 — The formula",
  "flx.s5.title":
    "From equilibrium to σ = {M}·{y} / {J}_x",
  "flx.s5.p1":
    "An element of area {dA} at a distance {y} from the neutral axis is loaded by an internal force σ·{dA}, where σ is the stress at that element: tension or compression depending on whether it is below or above the N.A. For the section to be in equilibrium, the sum of all internal forces must be zero and the sum of their moments about the N.A. must equal the moment M of the external forces at that section:",
  "flx.s5.p2":
    "A fibre at a distance {y} from the N.A. changes length in proportion to its distance. If σ_1 is the stress on the unit of area at distance 1 from the N.A. and σ the one at distance y:",
  "flx.s5.p3":
    "Substituting σ = σ_1·{y} into (1) and (2):",
  "flx.s5.p4":
    "Since σ_1 ≠ 0, (4) gives ∫{y} {dA} = 0 (6): the first moment of the area is zero, so the neutral axis is a centroidal axis. The axis {X}–{X} lies in the cross-section and crosses the longitudinal axis of the bar at the centroid.",
  "flx.s5.p5":
    "In (5) the integral ∫{y}² {dA} = {J}_x is the moment of inertia of the section about the neutral axis {X}–{X}, so {M} = σ_1·{J}_x and, from (3):",
  "flx.s5.p6":
    "This gives the stress σ at a generic point at distance {y} of a section loaded by a moment M. For safety, {M}_max is taken together with the farthest fibre from the neutral axis, v:",
  "flx.s5.p7":
    "{J}_x / v is called the section modulus {W}_x (cm³), and the formula becomes:",
  "flx.s6.kicker":
    "06 — Use",
  "flx.s6.title":
    "Verification and sizing",
  "flx.s6.ver":
    "Verification",
  "flx.s6.siz":
    "Sizing",
  "flx.s6.p1":
    "If the centroid of the section is not at mid-height there are two section moduli, {W}_1 = {J}_x / v_1 and {W}_2 = {J}_x / v_2, and for safety the smaller one is used.",
  "flx.s6.p2":
    "This is exactly the check the app’s results tab performs for a member with a section (σ = |N|/{A} + |M|·100/{S}_x ≤ σ_adm).",
  "flx.footer":
    "Transcribed and ordered from the course notes “Flexión AMS 2020”; the equation numbers are the notes’.",

  "tor.link":
    "Torsion: shear stress, twist and shaft sizing",
  "tor.title":
    "Torsion of circular shafts",
  "tor.lead":
    "Straight circular bars under a torque {M}_t: the shear strain γ, the stress τ = {M}_t·ρ / {J}_0, the angle of twist φ and how to verify or size a solid or hollow shaft. Based on Raffo, Estática y Resistencia de Materiales, ch. XXIII.",
  "tor.s1.kicker":
    "01 — Definition",
  "tor.s1.title":
    "Simple torsion",
  "tor.s1.p1":
    "A solid is in simple torsion when the forces on one side of a section reduce to a single couple lying in the plane of that section. Its moment {M}_t is the torque. The usual case is a straight piece loaded at its ends by couples of equal magnitude and opposite sense, each in the plane of an end section; or a piece clamped at one end and twisted by a couple at the other, the clamp providing the opposite reaction couple. Transmission shafts of machines are the typical example.",
  "tor.s1.p2":
    "Here we study straight circular torsion: a prism of constant circular cross-section, solid or hollow.",
  "tor.s2.kicker":
    "02 — What the bar does",
  "tor.s2.title":
    "Hypotheses and deformation",
  "tor.s2.p1":
    "Take a bar clamped at one end and twisted by {M}_t at the other. Experiments show that:",
  "tor.s2.h1":
    "The geometric axis stays straight.",
  "tor.s2.h2":
    "The other longitudinal fibres become helices.",
  "tor.s2.h3":
    "Each cross-section stays plane and perpendicular to the axis: the whole section just rotates about its centre O.",
  "tor.s2.p2":
    "So a point B of a section at distance l from the clamp moves to {B}′ along an arc, and the straight fibre BB_0 tilts by the shear strain γ. The section has turned an angle φ (radians) relative to the clamped one.",
  "tor.s2.fig":
    "Section before and after twisting: the point at radius ρ moves along an arc of angle φ, and the fibre of length l tilts by γ.",
  "tor.s2.p3":
    "From the geometry, the arc BB′ is ρ·φ and also γ·{l}, hence:",
  "tor.s3.kicker":
    "03 — Stress",
  "tor.s3.title":
    "From the strain to τ = {M}_t·ρ / {J}_0",
  "tor.s3.p1":
    "Shear strain and shear stress are linked by Hooke’s law for shear, with the shear modulus G (kg/cm²), related to E by {G} = 0.385·{E} (about 0.4·{E} for steel, the value used in the examples):",
  "tor.s3.p2":
    "Substituting γ = ρ·φ/{l} shows that τ is proportional to the distance ρ from the centre: zero at the centre, maximum on the outer fibres.",
  "tor.s3.p3":
    "To balance the torque, the elementary force τ·{dA} at distance ρ must have a moment about O equal to {M}_t when added over the whole section. Since G and φ/{l} are constants:",
  "tor.s3.p4":
    "where {J}_0 = ∫ρ² {dA} is the polar moment of inertia. So the unit twist is φ/{l} = {M}_t / ({G}·{J}_0). The product {G}·{J}_0 is the torsional rigidity of the bar. Eliminating φ/{l} gives the resistance equation, the analogue of σ = {M}·{y} / {J}_x in bending (valid for circular sections only):",
  "tor.s3.fig":
    "τ grows linearly with ρ: zero at the centre, τ_max at the surface.",
  "tor.s4.kicker":
    "04 — Solid section",
  "tor.s4.title":
    "The formulas you use",
  "tor.s4.p1":
    "For a solid circle {J}_0 = π·{D}⁴/32. With ρ = {D}/2 at the surface:",
  "tor.s4.p2":
    "And the total angle of twist of a bar of length l, in radians (multiply by 180/π for degrees):",
  "tor.s4.p3":
    "Units: {M}_t in kg·cm, l and D in cm, G in kg/cm², {J}_0 in cm⁴, φ in radians. Careful with kg·m: 1 kg·m = 100 kg·cm.",
  "tor.s5.kicker":
    "05 — Hollow section",
  "tor.s5.title":
    "Hollow circular shafts",
  "tor.s5.p1":
    "The same procedure holds. With outer diameter {D}_e, inner {D}_i and n = {D}_i / {D}_e:",
  "tor.s5.p2":
    "The material near the centre carries almost no stress, so a hollow shaft weighs less for the same τ_max. Equal torque and equal τ_max give {D} = {D}_e·∛(1 − n⁴). For {D}_e = 40 cm and {D}_i = 20 cm (n = 1/2) that is D ≈ 39 cm for the solid shaft, and the hollow one weighs about 79 % of it (areas 40² − 20² against 39²): roughly 20 % cheaper.",
  "tor.s6.kicker":
    "06 — Transmission shafts",
  "tor.s6.title":
    "Sizing a shaft from the power",
  "tor.s6.p1":
    "The torque comes from the power N (in CV) and the revolutions per minute n. With {P} = 7500·{N} kg·cm/s and ω = π·n/30:",
  "tor.s6.p2":
    "and, replacing in the sizing formula, the minimum diameter of the shaft (ignoring bending from pulleys and self-weight):",
  "tor.s7.kicker":
    "07 — Worked examples",
  "tor.s7.title":
    "Two exercises",
  "tor.s7.e1.title":
    "Verify a bar",
  "tor.s7.e1.p":
    "Steel round bar, {D} = 6 cm, {l} = 3 m, {M}_t = 200 kg·m. Find τ_max and φ. {G} = 0.4·2 100 000 = 840 000 kg/cm².",
  "tor.s7.e1.r":
    "{M}_t = 20 000 kg·cm\n{J}_0 = π·6⁴/32 = 127 cm⁴\nτ_max = 16·20 000 / (π·6³) ≈ 472 kg/cm²\nφ = 20 000·300 / (840 000·127) = 0.056 rad ≈ 3°12′.",
  "tor.s7.e2.title":
    "Size a bar",
  "tor.s7.e2.p":
    "Steel bar, {l} = 2 m, loaded by a 500 kg force with a 120 cm arm at the free end. τ_adm = 600 kg/cm², {G} = 800 000 kg/cm². Find D and φ.",
  "tor.s7.e2.r":
    "{M}_t = 500·120 = 60 000 kg·cm\n{R} = ∛(2·60 000 / (π·600)) ≈ 4 cm, so {D} = 8 cm\n{J}_0 = π·8⁴/32 ≈ 402 cm⁴\nφ = 60 000·200 / (800 000·402) ≈ 0.037 rad ≈ 2°7′.",
  "tor.note":
    "A note on the source: the book prints τ_max = 549 kg/cm² for the first exercise, but its own formula gives 472 kg/cm²; the value above is recomputed.",
  "tor.footer":
    "Summarised and recomputed from Raffo, C. M., Estática y Resistencia de Materiales (ch. XXIII, Torsión); equation numbers are not kept.",
  "axl.link":
    "Axial load: σ = N/A and elongation",
  "axl.title":
    "Axial load (tension and compression)",
  "axl.lead":
    "Simple tension and compression: the hypotheses that make σ = {N}/{A} uniform, the sizing and verification formulas, the elongation Δ{l} = {N}·{l}/({A}·{E}), self-weight, and three worked exercises. From the course notes “Axil AMS”.",
  "axl.s1.kicker":
    "01 — Definition",
  "axl.s1.title":
    "Simple axial load",
  "axl.s1.p1":
    "A bar is in simple tension or compression when the load P is applied at the centroid and equals N over the whole section, with {Q} = {M}_f = {M}_t = 0. (The notes call the area F; here it is A, to avoid confusion with a force.)",
  "axl.s1.p2":
    "Equilibrium of the section gives six conditions. Only the first one is not zero:",
  "axl.s1.e1":
    "{N} = ∫ σ {dA}",
  "axl.s1.e2":
    "0 = ∫ τ_xy {dA}        0 = ∫ τ_xz {dA}",
  "axl.s1.e3":
    "0 = ∫ (τ_xz·{y} − τ_xy·{z}) {dA}",
  "axl.s1.e4":
    "0 = ∫ σ·{z} {dA}        0 = ∫ σ·{y} {dA}",
  "axl.s2.kicker":
    "02 — Hypotheses",
  "axl.s2.title":
    "Why σ is uniform",
  "axl.s2.h1":
    "Hooke’s law: σ = {E}·ε, with {E} = tan α the slope of the σ–ε line.",
  "axl.s2.h2":
    "Saint-Venant: the cross-section stays plane and parallel to itself after the deformation, if it is far from the ends; so there is no stress concentration.",
  "axl.s2.p1":
    "The shear strains must then be zero or constant. (γ is the shear strain: the change of a right angle of the element, in radians, with τ = G·γ; not to be confused with the specific weight γ of section 04.) If γ = 0 then τ = 0. If γ were a nonzero constant, τ would be constant and ∫τ {dA} = 0 could not hold. So τ_xy = τ_xz = 0 and conditions 2, 3 and 4 are identically satisfied.",
  "axl.s2.p2":
    "Since the sections just translate parallel to themselves, ε = Δ{l}/{l} is constant, hence σ = {E}·ε is constant. Then ∫σ·{z} {dA} = σ·∫{z} {dA} and ∫σ·{y} {dA} = σ·∫{y} {dA} are the static moments of the area about the centroidal axes {y} and {z}: zero, so conditions 5 and 6 hold. The first one gives σ·{A} = {N}.",
  "axl.fig":
    "A bar under N: every cross-section carries the same σ = {N}/{A}.",
  "axl.fig2":
    "An element of the bar. Under axial load its right angles stay right: the shear strain is γ = 0, hence τ = 0 and only σ acts on its faces (left). An element that were sheared (γ ≠ 0, right, not the case here) would carry τ.",
  "axl.fig3":
    "The cross-section seen face on. Only σ_x acts on it (the x axis comes out of the page); both components of the shear stress, τ_xy (along y) and τ_xz (along z), are zero.",
  "axl.s3.kicker":
    "03 — Formulas",
  "axl.s3.title":
    "Sizing, verification and elongation",
  "axl.s3.sizing":
    "Sizing",
  "axl.s3.ver":
    "Verification",
  "axl.s3.p1":
    "The elongation comes from σ = {E}·ε with ε = Δ{l}/{l}, so {N}/{A} = {E}·Δ{l}/{l}:",
  "axl.s3.sign":
    "Sign: in compression N is negative, so sizing and verification use |N| and |σ|; the signed N is kept for the elongation (a shortening).",
  "axl.s3.p2":
    "Validity limits of these formulas:",
  "axl.s3.l1":
    "Only in the elastic range of the material.",
  "axl.s3.l2":
    "Only for a centred load, with uniformly distributed stress.",
  "axl.s3.l3":
    "In compression, only for short bars (longer ones buckle).",
  "axl.s3.l4":
    "The self-weight of the bar does not take part (see below).",
  "axl.s3.l5":
    "Holes concentrate stresses and weaken the bar.",
  "axl.s4.kicker":
    "04 — Steel data",
  "axl.s4.title":
    "Values used in the course",
  "axl.s4.th.mat":
    "Steel",
  "axl.s4.th.yield":
    "Tensile strength",
  "axl.s4.th.adm":
    "σ_adm",
  "axl.s4.p1":
    "{E} = 2 100 000 kg/cm² and γ = 7 800 kg/m³ (here γ is the specific weight, weight per volume, not the shear strain) for every steel. The safety factor is ν = 3: σ_adm is about the tensile strength divided by 3 (3 700 / 3 ≈ 1 233 → 1 200). The number in the name, St 37, is that strength in kg/mm².",
  "axl.s5.kicker":
    "05 — Self-weight",
  "axl.s5.title":
    "When the weight of the bar counts",
  "axl.s5.p1":
    "If the bar’s own weight takes part, the weight per unit area at the top is γ·{l} ({l} the length of the hanging bar), and it adds to the stress:",
  "axl.s5.p2":
    "Units: with γ in kg/m³ and l in m, γ·{l} comes out in kg/m². Divide by 10 000 to get kg/cm² before combining it with σ_adm.",
  "axl.s6.kicker":
    "06 — Worked exercises",
  "axl.s6.title":
    "Three exercises",
  "axl.s6.e1.title":
    "Size a cable and its elongation",
  "axl.s6.e1.p":
    "A steel cable passes over pulleys along 7 m + 10 m + 6 m + 2 m and holds 5 000 kg. σ_adm = 1 400 kg/cm², {E} = 2 100 000 kg/cm². Find the radius and the elongation. Then find the radius needed to keep the elongation to 10 % of that value.",
  "axl.s6.e1.r":
    "{A}_nec = 5 000 / 1 400 = 3.57 cm² = π·r² → r = 1.066 cm\nTotal length 700 + 1 000 + 600 + 200 = 2 500 cm\nΔ{l} = 5 000·2 500 / (3.57·2 100 000) = 1.67 cm\nFor Δ{l}′ = 0.167 cm: {A} = 5 000·2 500 / (0.167·2 100 000) = 35.7 cm² → r = 3.37 cm.",
  "axl.s6.e2.title":
    "Admissible load of a wire",
  "axl.s6.e2.p":
    "A hanging wire, 6 m long, radius 0.50 cm, σ_adm = 1 600 kg/cm². Find the admissible load.",
  "axl.s6.e2.r":
    "{A} = π·0.5² = 0.7854 cm²\n{F}_adm = σ_adm·{A} = 1 600·0.7854 = 1 256.6 kg.",
  "axl.s6.e3.title":
    "Imposed elongation",
  "axl.s6.e3.p":
    "The same cable ({A} = 3.57 cm², {l} = 25 m) is forced to elongate 5 cm. What load does that imply, and is it admissible?",
  "axl.s6.e3.r":
    "{F} = Δ{l}·{A}·{E} / {l} = 5·3.57·2 100 000 / 2 500 ≈ 15 000 kg\nσ = {F}/{A} ≈ 4 202 kg/cm² > σ_adm = 1 400: it does NOT verify.",
  "axl.footer":
    "Transcribed from the handwritten course notes “Axil AMS”; numbers in the exercises were recomputed and agree with the notes.",
  "fla.link":
    "Deflection of beams",
  "fla.title":
    "Deflection of beams",
  "fla.lead":
    "From the curvature 1/ρ = {M}/({E}·{J}) to the elastic line and the deflection f = ∫{M}·{x} {dx}/({E}·{J}), plus the seven usual cases and a calculator. From the course notes “Flecha AMS 2020”.",
  "fla.s1.kicker":
    "01 — Curvature",
  "fla.s1.title":
    "Deformation in normal pure bending",
  "fla.s1.p1":
    "A section of the beam rotates about its neutral axis. By similar triangles, a fibre at distance {y} from the neutral axis has strain ε = {y}/ρ, where ρ is the radius of curvature of the beam’s axis ({C} is the centre of curvature):",
  "fla.s1.e1":
    "1/ρ = ε / {y}",
  "fla.s1.p2":
    "With Hooke’s law ε = σ/{E} and the bending stress σ = {M}·{y}/{J}_x:",
  "fla.s1.e2":
    "ε = σ/{E} = {M}·{y} / ({J}_x·{E})",
  "fla.s1.p3":
    "Substituting gives the curvature, and the radius, whose units check out: (kg/cm²)·cm⁴ / (kg·cm) = cm.",
  "fla.s1.fig":
    "An element {ds} of the beam’s axis: ρ is the radius of curvature, dθ the angle between the two sections.",
  "fla.s2.kicker":
    "02 — Elastic line",
  "fla.s2.title":
    "The differential equation",
  "fla.s2.p1":
    "For an element of the axis, {ds} = ρ·{d}θ, so 1/ρ = dθ/{ds}, and for small slopes {ds} ≈ {dz}. Also tan θ = {dy}/{dz} ≈ θ. Therefore:",
  "fla.s2.e1":
    "1/ρ = dθ/{dz} = {d}²{y}/{dz}²",
  "fla.s2.p2":
    "With the axes the notes adopt ({z} grows while θ decreases) the sign is negative, 1/ρ = −{d}²{y}/{dz}², and equating with the curvature gives the differential equation of the elastic line:",
  "fla.s2.p3":
    "Integrating it once gives the slope θ({z}), and twice, the deflection {y}({z}), with the integration constants fixed by the supports.",
  "fla.s3.kicker":
    "03 — Deflection at a point",
  "fla.s3.title":
    "The deflection as an integral",
  "fla.s3.p1":
    "Take an element CD of length {dx} at distance {x} from the end where we want the deflection. The two sections rotate a relative angle dα, with {dx} = ρ·{d}α, so dα = {dx}/ρ. The tangent at D deviates from that at C, at the end, by:",
  "fla.s3.p2":
    "and adding over the whole length:",
  "fla.s3.p3":
    "That is the moment of the {M}/({E}·{J}) diagram about the end where the deflection is measured: the first moment-area theorem. For a cantilever, with {x} from the free end, it gives f directly.",
  "fla.s4.kicker":
    "04 — Usual cases",
  "fla.s4.title":
    "The seven cases",
  "fla.s4.p1":
    "Maximum deflection of the most common beams. In every case l is the span, E the elastic modulus and {J}_x the moment of inertia; q, P and p are the load ({p} is the maximum ordinate of a triangular load).",
  "fla.case.ss-udl":
    "Simply supported, uniform load",
  "fla.case.ss-point":
    "Simply supported, point load at mid-span",
  "fla.case.cant-udl":
    "Cantilever, uniform load",
  "fla.case.cant-point":
    "Cantilever, point load at the free end",
  "fla.case.cant-tri-down":
    "Cantilever, decreasing triangular load (max at the fixed end)",
  "fla.case.cant-tri-up":
    "Cantilever, increasing triangular load (max at the free end)",
  "fla.case.ss-tri":
    "Simply supported, triangular load",
  "fla.case.ss-tri.z":
    "The maximum is at z = 0.519·l from the end where the load is zero.",
  "fla.s4.note":
    "Each coefficient is checked in the app’s test suite against a numerical double integration of {M}/({E}·{J}).",
  "fla.calc.title":
    "Calculator",
  "fla.calc.case":
    "Case",
  "fla.calc.load.point":
    "P (kg)",
  "fla.calc.load.dist":
    "load (kg/cm)",
  "fla.calc.l":
    "l (cm)",
  "fla.calc.E":
    "E (kg/cm²)",
  "fla.calc.J":
    "J_x (cm⁴)",
  "fla.calc.result":
    "f_max",
  "fla.calc.ratio":
    "= l / ",
  "fla.footer":
    "Transcribed from the handwritten course notes “Flecha AMS 2020”.",
  "shr.link":
    "Shear in bending: Jourawski",
  "shr.title":
    "Shear stresses in bending",
  "shr.lead":
    "From pure shear and Cauchy’s theorem to the Jourawski–Colignon formula τ = {Q}·{S}/({J}·s), the parabolic distribution in a rectangle and the profile of a double-T. From the course notes “Tensiones de corte en la flexión”.",
  "shr.s1.kicker":
    "01 — Pure shear",
  "shr.s1.title":
    "Pure shear",
  "shr.s1.p1":
    "Pure shear occurs, exactly or approximately, in shearing and in rivets or bolts joining plates under tensile forces: the stress is taken as uniform over the area A that resists,",
  "shr.s1.e1":
    "τ = {Q} / {A}",
  "shr.s1.p2":
    "(The notes write the tangential stress with the same letter as the normal one; here τ is always tangential.)",
  "shr.s2.kicker":
    "02 — Cauchy",
  "shr.s2.title":
    "Cauchy’s theorem and sliding stresses",
  "shr.s2.p1":
    "On two normal planes whose intersection defines an edge, the components of the tangential stresses perpendicular to that edge are equal in magnitude and both go towards, or both away from, the edge:",
  "shr.s2.e1":
    "τ_xy = τ_yx        τ_xz = τ_zx        τ_yz = τ_zy",
  "shr.s2.p2":
    "In a beam under shear and moment, the horizontal stresses needed to keep equilibrium would produce sliding on horizontal planes: shear on vertical planes necessarily implies shear on horizontal planes, and vice versa. These are the sliding stresses τ_L, present in all fibres (stacked planks that slide against each other are the picture).",
  "shr.s2.p3":
    "The shear Q at a section is the projection, perpendicular to the axis of the bar, of the resultant of all the forces on its left; by equilibrium, that of the forces on the right is equal and opposite, acting on an infinitely close section.",
  "shr.s2.fig":
    "Cauchy: on two perpendicular planes the shear stresses τ_xy and τ_yx are equal; both arrows point towards the common edge (here the top right) or both away from it.",
  "shr.s3.fig":
    "Slice {dx} of the beam: the normal stresses give {N}_Ω on section 1 and {N}_Ω + {dN}_Ω on section 2 over the hatched area Ω, at distance {y} from the neutral axis; the difference {dN}_Ω is balanced by the shear force {dT} on the cut.",
  "shr.steps.title":
    "Step by step: the cuts we make to the beam",
  "shr.steps.1":
    "We cut the beam with two sections, 1 and 2, a distance dx apart. The slice is in equilibrium with M and Q on face 1 and M + dM and Q on face 2: the shear hardly changes over dx, but the moment grows by dM = Q·dx.",
  "shr.steps.2":
    "The moments give linear normal stresses, zero at the neutral axis: σ = M·y/J_x on face 1 and σ + dσ = (M + dM)·y/J_x on face 2, a little larger.",
  "shr.steps.3":
    "We cut the slice with a surface parallel to the axis, at a distance y from the neutral axis. From the side it is a line; on the cross-section it is the curve of width s. Above it stays the part Ω.",
  "shr.steps.4":
    "The cut surface in perspective: the curve s of the cross-section pushed along dx, parallel to the axis. That is what “cylindrical” means here (any curve, not only a circle). If s is a straight line (rectangle, double T) the surface is a plane, a particular case; if it is any curve, the surface is curved. In both, the part Ω has the same shape on face 1 and on face 2. The distance dx is measured along the axis, between face 1 (the front one, where the curve s is drawn) and face 2 (the back one). The small τ are the shear stresses: on the cut surface they are parallel to the axis (they are what balances {dN}_Ω), and on the section they are perpendicular to the curve s, both pointing away from their common edge (Cauchy).",
  "shr.steps.side":
    "side view",
  "shr.steps.section":
    "cross-section",
  "shr.steps.5":
    "We isolate the part Ω: the normal stresses on it give {N}_Ω on face 1 and {N}_Ω + {dN}_Ω on face 2 (it is not the same force because the moment changed, dM = Q·dx), and the shear force dT on the cut balances the difference, dT = {dN}_Ω.",
  "shr.steps.plane":
    "straight s: a plane",
  "shr.steps.curved":
    "any curve s: curved surface",
  "shr.steps.axis":
    "axis",
  "shr.s3.kicker":
    "03 — Jourawski",
  "shr.s3.title":
    "The Jourawski–Colignon formula",
  "shr.s3.p1":
    "The existence of shear produces tangential stresses in the plane of the section. Take a beam of constant section and a slice of length {dx} between sections 1 and 2. Because of bending, at a distance {y} from the neutral axis the stress is σ = {M}·{y}/{J}_x on section 1 and σ + dσ = ({M} + {dM})·{y}/{J}_x on section 2.",
  "shr.s3.why":
    "Not in the notes, but it is what explains why there is shear at all: {N}_Ω (written N in the notes) is the force given by the normal stresses on the part Ω only (not the axial force of the bar, which is zero in bending), and {N}_Ω = ({M}/{J}_x)·{S}_x. Between faces 1 and 2 the moment goes from {M} to {M} + {dM}, and that change is the shear force: {dM} = {Q}·{dx}. So {dN}_Ω = ({dM}/{J}_x)·{S}_x = {Q}·{dx}·{S}_x/{J}_x is not zero because {Q} is not zero. In pure bending ({Q} = 0) the two forces are equal, {dN}_Ω = 0, no force {dT} is needed on the cut and there is no shear stress.",
  "shr.s3.why.ex":
    "Example: rectangle 10 × 20 cm, cut at y = 5 cm above the neutral axis: S_x = 10·5·7.5 = 375 cm³, J_x = 10·20³/12 = 6 667 cm⁴. With M = 100 000 kg·cm the part Ω carries {N}_Ω ≈ 5 625 kg; with M + dM = 101 000 kg·cm, {N}_Ω + {dN}_Ω ≈ 5 681 kg. The difference {dN}_Ω ≈ 56 kg is what dT must balance ({dN}_Ω = dM·S_x/J_x = 1 000·375/6 667).",
  "shr.s3.p2":
    "Now cut off part of the slice by a cylindrical surface of width s. On the hatched part (area Ω) the normal stresses give a force {N}_Ω on section 1 and {N}_Ω + {dN}_Ω on section 2; both are coaxial and their resultant is",
  "shr.s3.e1":
    "{dN}_Ω = ∫Ω ({dM}/{J}_x)·{y} dΩ",
  "shr.s3.p3":
    "That force tends to slide the part above the surface against the rest. Tangential stresses τ on the separating surface oppose it; they are parallel to the axis and vary continuously. With s the length of the curve where the surface meets the section, {dT} = {dx}·∫τ {ds}, and equilibrium requires {dT} = {dN}_Ω:",
  "shr.s3.e2":
    "({dM}/{J}_x)·∫Ω {y} dΩ = {dx}·∫s τ {ds}",
  "shr.s3.p4":
    "The integral on the left is the static moment {S}_x of the area Ω about the neutral axis, and the one on the right is τ_m·s, with τ_m the mean value of τ along s. As {dM}/{dx} = {Q}:",
  "shr.s3.p5":
    "By Cauchy’s theorem these longitudinal sliding stresses give, in the plane of the section, tangential stresses normal to the curve s at every point; τ_m is their mean value. {S}_x is the static moment of the part of the section on one side of the cut, and s is the width of the cut.",
  "shr.s4.kicker":
    "04 — Rectangle",
  "shr.s4.title":
    "Distribution in a rectangular section",
  "shr.s4.p1":
    "For b × h, with the cut at a height {y} above the neutral axis, s = {b}, {J}_x = {b}·{h}³/12 and the static moment of the part above is {S}_x = {b}·({h}/2 − {y})·[({h}/2 − {y})/2 + {y}] = ½·{b}·({h}²/4 − {y}²). Replacing:",
  "shr.s4.p2":
    "The distribution is a parabola, zero at the top and bottom fibres and largest at the neutral axis ({y} = 0):",
  "shr.s4.p3":
    "that is 50 % more than the mean shear {Q}/area.",
  "shr.s4.ex":
    "Example: {b} = 10 cm, {h} = 20 cm, {Q} = 1 000 kg → mean {Q}/{A} = 5 kg/cm², τ_max = 1.5·1 000 / 200 = 7.5 kg/cm².",
  "shr.s4.fig":
    "Rectangle: τ is parabolic, with its maximum at the neutral axis.",
  "shr.s5.kicker":
    "05 — Double-T",
  "shr.s5.title":
    "Double-T profile",
  "shr.s5.p1":
    "With flange width b, overall depth h, clear depth {h}_0 between flanges (the web is δ_1 thick, each flange δ thick) and {J}_x of the whole profile, the same formula gives, for a cut through the flange and through the web:",
  "shr.s5.flange":
    "In the flange",
  "shr.s5.web":
    "In the web",
  "shr.s5.p2":
    "At the junction of the web and the flange the width of the cut goes from b to δ_1, so τ jumps by the factor {b}/δ_1: the web carries almost all the shear, and in the flanges the stresses are small. This is why, in practice, the shear of an I-beam is checked as Q divided by the area of the web.",
  "shr.s5.fig":
    "Double-T: τ is small in the flanges, jumps at the junction and is almost constant in the web.",
  "shr.footer":
    "Transcribed from the handwritten course notes “Tensiones de corte en la flexión”; the formulas are checked in the test suite (the stresses add up to {Q}).",

  "pln.link":
    "Plane areas: centroid, inertia and Steiner",
  "pln.title":
    "Moments of plane areas",
  "pln.lead":
    "Static moments and centroids, moments of inertia, the Steiner (parallel axes) theorem, rotated axes and principal axes. From the course notes “Momentos de superficies planas”.",
  "pln.s1.kicker":
    "01 — First order",
  "pln.s1.title":
    "Static moments",
  "pln.s1.p1":
    "The static moment (first-order moment) of a plane area about an axis in its plane is the product of the area by the distance from its centroid to that axis. For a differential {dA} at coordinates {x}, {y}:",
  "pln.s1.e1":
    "{S}_x = ∫ {y} {dA}        {S}_y = ∫ x {dA}",
  "pln.s1.p2":
    "Units: cm³ for areas (distance × area), kg·cm for masses.",
  "pln.s1.p3":
    "Example, a rectangle b × h resting on the X axis: {dA} = {b}·{dy}, so {S}_x = {b}·∫₀^h {y} {dy} = {b}·{h}²/2. About a horizontal axis through its centroid the integral runs from −{h}/2 to +{h}/2 and gives zero: for every element above the axis there is another at the same distance below it. Hence:",
  "pln.s1.p4":
    "The static moment of an area about a centroidal axis is zero.",
  "pln.s2.kicker":
    "02 — Centroids",
  "pln.s2.title":
    "The centroid",
  "pln.s2.p1":
    "The centroid of an area is the point whose coordinates are the static moments divided by the area. It coincides with the centre of gravity (the point of application of the resultant of the weights) only when the body is homogeneous and of constant thickness, that is, with a uniform mass per unit area. For a system of masses the same formulas are used with the masses in place of the areas (as in the example with three weights):",
  "pln.s2.e1":
    "{x}_g = Σ {A}_i·{x}_i / Σ {A}_i = {S}_y / {A}",
  "pln.s2.e2":
    "{y}_g = Σ {A}_i·{y}_i / Σ {A}_i = {S}_x / {A}",
  "pln.s2.p2":
    "For a continuous area the sums become integrals, {x}_g = ∫{x} {dA} / ∫{dA} and {y}_g = ∫{y} {dA} / ∫{dA}.",
  "pln.s2.ex.title":
    "Worked examples from the notes",
  "pln.s2.ex1.t":
    "Rectangle 4 × 16 with its corners at (6, 4) and (10, 20)",
  "pln.s2.ex1.r":
    "{A} = 64\n{S}_x = 4·(20² − 4²)/2 = 768\n{S}_y = 16·(10² − 6²)/2 = 512\n{y}_g = 768/64 = 12\n{x}_g = 512/64 = 8.",
  "pln.s2.ex2.t":
    "Three masses: 300 kg at (30, 70), 800 kg at (80, 100), 1 000 kg at (60, 40)",
  "pln.s2.ex2.r":
    "{M} = 2 100 kg\n{S}_y = 133 000 kg·cm\n{S}_x = 141 000 kg·cm\n{x}_g = 63.33 cm\n{y}_g = 67.14 cm.",
  "pln.s2.ex3.t":
    "Irregular plate split into three rectangles (26, 50 and 75 cm²)",
  "pln.s2.ex3.r":
    "{A} = 151 cm²\n{S}_y = 26·6.5 + 50·5 + 75·7.5 = 981.5\n{S}_x = 26·11 + 50·7.5 + 75·2.5 = 848.5\n{x}_g = 6.50 cm\n{y}_g = 5.62 cm.",
  "pln.s3.kicker":
    "03 — Composite areas",
  "pln.s3.title":
    "Adding and subtracting areas",
  "pln.s3.p1":
    "An irregular figure is split into parts whose area and centroid are known. A part that is empty counts with a negative area. The notes’ door with a rectangular opening gives the same centroid both ways:",
  "pln.s3.add":
    "By adding the four solid pieces: {A} = 19 687.5 cm², {S}_x = 1 775 390.63, {S}_y = 2 589 843.75 cm³ → {y}_g = 90.18 cm, {x}_g = 131.55 cm.",
  "pln.s3.sub":
    "By subtracting the hole from the full door: (30 000·100 − 10 312.5·118.75) / 19 687.5 = 90.18 cm and (30 000·125 − 10 312.5·112.5) / 19 687.5 = 131.55 cm.",
  "pln.s4.kicker":
    "04 — Second order",
  "pln.s4.title":
    "Moments of inertia",
  "pln.s4.p1":
    "The product of inertia (centrifugal moment) multiplies {dA} by both distances; it can be positive, negative or zero. The moment of inertia multiplies {dA} by the square of the distance to an axis, so it is always positive. The polar moment uses the distance to a point. All are in length⁴ (cm⁴):",
  "pln.s4.e1":
    "{J}_xy = ∫ {x}·{y} {dA}",
  "pln.s4.e2":
    "{J}_x = ∫ {y}² {dA}        {J}_y = ∫ {x}² {dA}",
  "pln.s4.e3":
    "{J}_p = ∫ ρ² {dA} = {J}_x + {J}_y",
  "pln.s4.p2":
    "The radius of gyration is the distance i at which the whole area would have to be concentrated to give the same moment:",
  "pln.s4.e4":
    "{J} = {A}·i²        i = √({J}/{A})        i_p² = i_x² + i_y²",
  "pln.s4.p3":
    "For a rectangle b × h about its horizontal centroidal axis, integrating {y}²·{b}·{dy} from −{h}/2 to +{h}/2:",
  "pln.s4.p4":
    "Position matters. A rectangle of 8 × 16 cm (128 cm²) with the long side parallel to Y has {J}_x = 8·16³/12 = 2 730.67 cm⁴; turned 90° (16 wide, 8 high) it has {J}_x = 16·8³/12 = 682.67 cm⁴: four times less with the same material. This is why the long side goes in the direction of the bending.",
  "pln.s4.p5":
    "The moments are additive: if A is split into parts, {J} = {J}_1 + {J}_2 + …; and a hollow part is subtracted, {J} = {J}_total − {J}′ − J″.",
  "pln.s5.kicker":
    "05 — Steiner",
  "pln.s5.title":
    "Steiner’s theorem (parallel axes)",
  "pln.s5.p1":
    "Statement: the moment of inertia of an area about any axis of its plane equals its moment of inertia about the parallel centroidal axis, plus the product of the area by the square of the distance between both axes.",
  "pln.s5.p2":
    "Take axes X, Y displaced a and b from the centroidal ones, so {x} = {a} + {x}_g and {y} = {b} + {y}_g. In {J}_xy = ∫xy {dA} the product expands into four integrals; two of them are static moments about centroidal axes, hence zero:",
  "pln.s5.e1":
    "{J}_xy = {J}_xgyg + {A}·a·{b}",
  "pln.s5.p3":
    "and for each axis:",
  "pln.s5.fig":
    "Axes X, Y displaced from the centroidal axes {X}_g, {Y}_g by b and a.",
  "pln.s5.use.title":
    "What is it for? (exam question)",
  "pln.s5.use.p1":
    "Tables and manuals give the moments of regular figures about their centroidal axes. Steiner’s theorem moves them to any other parallel axis, without integrating again. It is how the inertia of a composite section is obtained (each part about the common axis of the whole) and how the inertia of a built-up profile or a section whose parts do not share a centroid is computed.",
  "pln.s5.use.p2":
    "Since {A}·{d}² is never negative, the moment of inertia about a centroidal axis is the smallest among all the parallel axes.",
  "pln.s5.calc.title":
    "Steiner calculator: rectangle",
  "pln.s5.calc.b":
    "b (cm)",
  "pln.s5.calc.h":
    "h (cm)",
  "pln.s5.calc.d":
    "d (cm)",
  "pln.s5.calc.hint":
    "d is the distance from the centroidal axis to the parallel axis. With d = h/2 the axis is the base of the rectangle and J_x = b·h³/3.",
  "pln.s5.calc.jg":
    "J_xg",
  "pln.s5.calc.area":
    "A",
  "pln.s5.calc.ad2":
    "A·d²",
  "pln.s5.calc.j":
    "J_x",
  "pln.s6.kicker":
    "06 — Rotated axes",
  "pln.s6.title":
    "Axes rotated an angle α",
  "pln.s6.p1":
    "With axes {X}′, {Y}′ rotated α about the same origin, {x}′ = {x}·cosα + {y}·sinα and {y}′ = {y}·cosα − {x}·sinα. Expanding {J}_x′ = ∫{y}′² {dA} and {J}_y′ = ∫{x}′² {dA}, and using 2·sinα·cosα = sin 2α:",
  "pln.s6.e1":
    "{J}_x′ = {J}_x·cos²α + {J}_y·sin²α − {J}_xy·sin 2α",
  "pln.s6.e2":
    "{J}_y′ = {J}_x·sin²α + {J}_y·cos²α + {J}_xy·sin 2α",
  "pln.s6.e3":
    "{J}_x′y′ = {J}_xy·cos 2α + ({J}_x − {J}_y)/2·sin 2α",
  "pln.s6.p2":
    "Adding the first two shows that {J}_x + {J}_y does not depend on α (it is the polar moment).",
  "pln.s7.kicker":
    "07 — Principal axes",
  "pln.s7.title":
    "Principal axes and moments",
  "pln.s7.p1":
    "Everything above depends on α. The moments of inertia reach a maximum and a minimum about two perpendicular axes, the principal axes of inertia, and the product of inertia about them is zero; the corresponding moments are the principal moments of inertia. The product of inertia, instead, can be zero or negative.",
  "pln.s7.p2":
    "Setting dJ_y′/{d}α = 0 gives ({J}_y − {J}_x)·sin 2α_1 − 2·{J}_xy·cos 2α_1 = 0, hence:",
  "pln.s7.e1":
    "tg 2α_1 = 2·{J}_xy / ({J}_y − {J}_x)",
  "pln.s7.p3":
    "This holds for two values of 2α_1 that differ by 180°, so there are two values of α_1 that differ by 90°: the two principal axes.",
  "pln.s7.p4":
    "If the two principal moments are different that pair is unique; if they are equal (a circle, a square) every orthogonal pair through the centroid is principal. The notes call every maximum/minimum pair “conjugate” first and then the orthogonal one “principal”; the definition above is the one to keep.",
  "pln.s7.p5":
    "Not in the notes, but a direct consequence: {J}_1,2 = ({J}_x + {J}_y)/2 ± √((({J}_x − {J}_y)/2)² + {J}_xy²).",
  "pln.footer":
    "Transcribed from the course notes “Momentos de superficies planas”. The examples are checked in the test suite.",

  "pnd.link":
    "Buckling: Euler load and slenderness",
  "pnd.title":
    "Buckling (instability of equilibrium)",
  "pnd.lead":
    "When a compressed bar stops being safe because of its stress and starts being unsafe because of its shape: stable, indifferent and unstable equilibrium, Euler’s critical load, slenderness and the effect of the end conditions. From the course notes “Pandeo AMS”.",
  "pnd.s1.kicker":
    "01 — Equilibrium",
  "pnd.s1.title":
    "Stable, indifferent and unstable equilibrium",
  "pnd.s1.p1":
    "A straight bar under compression can be checked with σ = {F}/{A} ≤ σ_adm as long as it is short: the notes give the condition l < 30·{b}, with b the smallest width of the section. If l > 30·{b} the stress check is no longer enough and the buckling check is needed, because the bar can reach an unstable equilibrium, in which the smallest lateral force deviates it from its axis and breaks it as it deforms, before the stress reaches σ_adm. Whether it does depends on the load {F} compared with {F}_k (below).",
  "pnd.s1.p2":
    "For a piece of given section A and length l there is a load {F} = {F}_k, the critical buckling load, that corresponds to a state of indifferent equilibrium. Load the bar with F and apply a transverse load H; three cases appear:",
  "pnd.s1.c1.t":
    "F < {F}_k: stable",
  "pnd.s1.c1.d":
    "When H is removed the bar returns to its straight position.",
  "pnd.s1.c2.t":
    "{F} = {F}_k: indifferent",
  "pnd.s1.c2.d":
    "When H is removed the bar stays in the deviated position.",
  "pnd.s1.c3.t":
    "F > {F}_k: unstable",
  "pnd.s1.c3.d":
    "Even when H stops the bar keeps deforming until it breaks.",
  "pnd.s1.p3":
    "The same classification (stable, indifferent, unstable) applies to any equilibrium: after a small disturbance the body goes back, stays or moves away.",
  "pnd.s2.kicker":
    "02 — Hypotheses",
  "pnd.s2.title":
    "Conditions of the bar",
  "pnd.s2.h1":
    "Both ends are hinged, with no friction, one of them guided along the axis of the bar.",
  "pnd.s2.h2":
    "The compressive force acts exactly on the axis of the bar.",
  "pnd.s2.h3":
    "The material is elastic and homogeneous ({E} constant).",
  "pnd.s2.h4":
    "No lateral forces act on the bar.",
  "pnd.s3.kicker":
    "03 — Euler",
  "pnd.s3.title":
    "Critical load and slenderness",
  "pnd.s3.p1":
    "The force at which buckling starts is the critical load or buckling limit. With the bending moment {M} = {F}·s at a section where the bar has deflected s, Euler’s expression is, valid only for σ ≤ σ_EL (the elastic limit):",
  "pnd.s3.p2":
    "{J}_min is the smallest moment of inertia of the section (the bar buckles about the weak axis), c the end-condition coefficient and l the length. With {J}_min = i_min²·{A}, where i = √({J}/{A}) is the radius of gyration, and the slenderness λ = {l}_0 / i_min, with the equivalent length {l}_0 = c·{l} (the distance between two consecutive inflection points of the deformed bar):",
  "pnd.s3.p3":
    "Dividing by the area gives the critical stress. Its graph against λ is a hyperbola, Euler’s hyperbola: the more slender the bar, the lower the stress it can carry.",
  "pnd.s3.p4":
    "For the pinned bar c = 1, so {l}_0 = {l}; the cantilever buckles over twice its length and the fixed–fixed bar over half of it (next section).",
  "pnd.s3.fig":
    "Euler’s hyperbola σ_k(λ) for steel, {E} = 2 100 000 kg/cm²; only the branch with σ_k below the elastic limit is valid.",
  "pnd.s3.fig.axis.x":
    "λ",
  "pnd.s3.fig.axis.y":
    "σ_k",
  "pnd.s4.kicker":
    "04 — End conditions",
  "pnd.s4.title":
    "The coefficient c",
  "pnd.s4.p1":
    "c = {l}_0 / l compares the buckling length with the real length. The fixed-free cantilever buckles over twice its length; the fixed-fixed bar over half of it:",
  "pnd.s4.fixedfree":
    "fixed–free",
  "pnd.s4.pinned":
    "pinned–pinned",
  "pnd.s4.fixedpinned":
    "fixed–pinned",
  "pnd.s4.fixedfixed":
    "fixed–fixed",
  "pnd.s4.p2":
    "Since {F}_k is proportional to 1/c², fixing both ends multiplies the critical load by 4 with respect to the pinned bar, and the cantilever divides it by 4.",
  "pnd.s5.kicker":
    "05 — Worked exercises",
  "pnd.s5.title":
    "Exercises from the notes",
  "pnd.s5.e1.t":
    "IPN 10, {h} = 7 m ({J}_y = 12.20 cm⁴)",
  "pnd.s5.e1.r":
    "Pinned (c = 1): {F}_k = π²·2 100 000·12.20 / 700² = 516 kg\nFixed–fixed (c = 0.5): {F}_k = 2 064 kg.",
  "pnd.s5.e2.t":
    "IPN 23, {h} = 7 m ({J}_y = 189 cm⁴)",
  "pnd.s5.e2.r":
    "Pinned: {F}_k = π²·2 100 000·189 / 700² = 7 994 kg\nFixed–fixed (c = 0.5): {F}_k = 31 978 kg.",
  "pnd.s5.e3.t":
    "Bar 15 × 24 cm, 8 m long, pinned, with 350 t (σ_adm = 1 200 kg/cm²)",
  "pnd.s5.e3.r":
    "{A} = 360 cm², σ = 350 000/360 = 972.2 kg/cm² < 1 200: it passes the stress check\n{J}_min = 24·15³/12 = 6 750 cm⁴ and {F}_k = π²·2 100 000·6 750 / 800² = 218 596 kg < 350 000 kg: it buckles\nThe load “admissible by stress”, 1 200·360 = 432 t, is not the real limit\nThe longest bar that carries 350 t is {l} = √(π²·{E}·{J}/{F}) = 632 cm.",
  "pnd.s5.e4.t":
    "Cantilever (c = 2) carrying 135 000 kg, with {J}_y = 14 435 cm⁴",
  "pnd.s5.e4.r":
    "{l}_max = √(π²·2 100 000·14 435 / (4·135 000)) = 744.34 cm = 7.44 m.",
  "pnd.s5.note":
    "Two details of the handwritten notes: the profile of the last exercise is written “IPB 60”, but {J}_y = 14 435 cm⁴ is that of an IPB 700 (the table has 14 440); and the result is written “7.44 cm” where it means 7.44 m.",
  "pnd.calc.title":
    "Euler calculator",
  "pnd.calc.E":
    "E (kg/cm²)",
  "pnd.calc.J":
    "J_min (cm⁴)",
  "pnd.calc.A":
    "A (cm²)",
  "pnd.calc.l":
    "l (cm)",
  "pnd.calc.c":
    "c",
  "pnd.calc.F":
    "F (kg)",
  "pnd.calc.Fk":
    "F_k",
  "pnd.calc.lambda":
    "λ",
  "pnd.calc.sk":
    "σ_k",
  "pnd.calc.state":
    "Equilibrium under F",
  "pnd.calc.stable":
    "stable",
  "pnd.calc.indifferent":
    "indifferent",
  "pnd.calc.unstable":
    "unstable: it buckles",
  "pnd.calc.hint":
    "Euler holds only while σ_k is below the stress at the elastic limit; for stockier bars the formula overestimates F_k.",
  "pnd.footer":
    "Transcribed from the handwritten course notes “Pandeo AMS”; the numbers in the exercises were recomputed and agree with the notes.",
  "tns.link":
    "Stress state: tensor and principal stresses",
  "tns.title":
    "State of stress at a point",
  "tns.lead":
    "The stress tensor, its invariants and classification, the stress vector on any plane, and the principal stresses, directions and planes. The worked exercise is the professor’s (“Estado de tensión EJ1”); the explanations around it are ours.",
  "tns.s1.kicker":
    "01 — The tensor",
  "tns.s1.title":
    "Writing the stress tensor",
  "tns.s1.p1":
    "The state of stress at a point B is the set of stresses on three perpendicular planes through it. Each plane gives one normal stress (σ_x, σ_y, σ_z) and two shear stresses; because of the reciprocity of shear stresses τ_xy = τ_yx, τ_yz = τ_zy and τ_xz = τ_zx, so the tensor is symmetric and has six independent components:",
  "tns.s1.p2":
    "In the exercise (MPa): σ_x = −20, σ_y = 30, σ_z = 0, τ_xy = 10, τ_yz = 0 and τ_xz = 5. Tension is positive, compression negative.",
  "tns.f1":
    "The state of stress at a point: on each of the three visible faces, one normal stress (red) and two shear stresses (teal), all starting at the centre of the face, positive along the axes ({x} right, {y} up, {z} toward the viewer). The shear pairs τ_xy = τ_yx, τ_yz = τ_zy, τ_xz = τ_zx are equal.",
  "tns.f2":
    "A plane through B seen edge-on, with unit normal n: the stress vector ρ splits into the normal stress σ (along n) and the tangential stress τ (in the plane), |ρ|² = σ² + τ².",
  "tns.f3":
    "On the principal planes the shear stresses are zero: only σ_1, σ_2 and σ_3 remain, along the principal directions.",
  "tns.f4":
    "The three Mohr circles of the exercise, drawn to scale from its principal stresses (upper halves; not in the notes). The largest, between σ_3 and σ_1, gives τ_max = (σ_1 − σ_3)/2 ≈ 27.5 MPa.",
  "tns.s2.kicker":
    "02 — Invariants",
  "tns.s2.title":
    "Invariants and classification",
  "tns.s2.p1":
    "The three invariants do not change when the axes are rotated; they are also the symmetric functions of the principal stresses:",
  "tns.s2.e1":
    "{I}_1 = σ_x + σ_y + σ_z = σ_1 + σ_2 + σ_3",
  "tns.s2.e2":
    "{I}_2 = (σ_x·σ_y − τ_xy²) + (σ_y·σ_z − τ_yz²) + (σ_x·σ_z − τ_xz²) = σ_1·σ_2 + σ_2·σ_3 + σ_1·σ_3",
  "tns.s2.e3":
    "{I}_3 = det {T} = σ_x·σ_y·σ_z + 2·τ_xy·τ_yz·τ_xz − (σ_x·τ_yz² + σ_y·τ_xz² + σ_z·τ_xy²) = σ_1·σ_2·σ_3",
  "tns.s2.p2":
    "Classification: if {I}_3 ≠ 0 the state is triple or spatial (three nonzero principal stresses); if {I}_3 = 0 and {I}_2 ≠ 0 it is double or plane; if only {I}_1 ≠ 0 it is simple or uniaxial.",
  "tns.s2.p3":
    "In the exercise:\n{I}_1 = −20 + 30 + 0 = 10 MPa\n{I}_2 = (−600 − 100) + (0 − 0) + (0 − 25) = −725 MPa²\n{I}_3 = 0 + 0 − (0 + 30·25 + 0) = −750 MPa³\nSince {I}_3 ≠ 0 the state at B is triple (spatial).",
  "tns.s3.kicker":
    "03 — Stress vector",
  "tns.s3.title":
    "Stress on a plane of normal n",
  "tns.s3.p1":
    "For a plane through B with unit normal n = ({l}, m, n), the stress vector ρ is the tensor applied to the normal. Its component along n is the normal stress σ, and what is left is the tangential stress τ:",
  "tns.s3.e1":
    "ρ = {T} · n",
  "tns.s3.e2":
    "σ = (ρ · n) n",
  "tns.s3.e3":
    "τ = ρ − σ        |ρ|² = |σ|² + |τ|²",
  "tns.s3.p2":
    "In the exercise, with n = (0.5; 0.5; 0.7071):\nρ = (−1.4645; 20; 2.5) MPa, |ρ| = 20.21 MPa\nσ = (5.5178; 5.5178; 7.8032) MPa, |σ| = 11.04 MPa\nτ = (−6.9823; 14.4822; −5.3032) MPa, |τ| = 16.93 MPa.",
  "tns.s4.kicker":
    "04 — Principal stresses",
  "tns.s4.title":
    "Principal stresses, directions and planes",
  "tns.s4.p1":
    "There are three perpendicular planes on which the shear stress is zero: the principal planes. The normal stress on them is a principal stress. They are the roots of the characteristic equation:",
  "tns.s4.e1":
    "σ³ − {I}_1·σ² + {I}_2·σ − {I}_3 = 0",
  "tns.s4.p2":
    "The roots are real because the tensor is symmetric; ordered, σ_1 ≥ σ_2 ≥ σ_3. For each root the principal direction n = ({l}, m, n) solves",
  "tns.s4.e2":
    "(σ_x − σ)·{l} + τ_yx·m + τ_zx·n = 0\nτ_xy·{l} + (σ_y − σ)·m + τ_zy·n = 0\nτ_xz·{l} + τ_yz·m + (σ_z − σ)·n = 0",
  "tns.s4.p3":
    "The three equations are dependent, so one unknown is fixed ({a} = 1) and the other two solved; then the vector is normalised dividing by (a² + {b}² + c²)^½. The sign of the direction is arbitrary. The plane perpendicular to each direction is the corresponding principal plane.",
  "tns.s4.p4":
    "In the exercise:\nσ_1 = 31.9542 MPa\nσ_2 = 1.02156 MPa\nσ_3 = −22.97576 MPa\nTheir sum is {I}_1 = 10 and their product is {I}_3 = −750, as it has to be.",
  "tns.s5.kicker":
    "05 — The directions",
  "tns.s5.title":
    "Principal directions of the exercise",
  "tns.s5.th.s":
    "Principal stress",
  "tns.s5.th.sys":
    "System solved ({a} = 1)",
  "tns.s5.th.n":
    "Direction n",
  "tns.s5.r1":
    "σ_1 = 31.9542: −51.9542·a + 10·{b} + 5·c = 0, 10·a − 1.9542·{b} = 0 → {b} = 5.1172, c = 0.1565",
  "tns.s5.r2":
    "σ_2 = 1.02156: −21.02156·a + 10·{b} + 5·c = 0, 10·a + 28.97844·{b} = 0 → {b} = −0.3451, c = 4.8945",
  "tns.s5.r3":
    "σ_3 = −22.97576: 2.97576·a + 10·{b} + 5·c = 0, 10·a + 52.97576·{b} = 0 → {b} = −0.1888, c = −0.2176",
  "tns.s5.n1":
    "(0.1917 ; 0.981 ; 0.03)",
  "tns.s5.n2":
    "(0.1997 ; −0.0689 ; 0.97743)",
  "tns.s5.n3":
    "(0.961 ; −0.18139 ; −0.20912)",
  "tns.s5.p1":
    "The tests of the app recompute every number of the exercise from the tensor.",
  "tns.calc.title":
    "Calculator",
  "tns.calc.n":
    "normal n (it is normalised)",
  "tns.calc.inv":
    "Invariants",
  "tns.calc.kind":
    "State",
  "tns.calc.triple":
    "triple (spatial)",
  "tns.calc.double":
    "double (plane)",
  "tns.calc.simple":
    "simple (uniaxial)",
  "tns.calc.null":
    "no stress",
  "tns.calc.plane":
    "Stress on the plane",
  "tns.calc.rho":
    "ρ",
  "tns.calc.sigma":
    "σ (normal)",
  "tns.calc.tau":
    "τ (tangential)",
  "tns.calc.princ":
    "Principal stresses and directions",
  "tns.calc.any":
    "any direction (the three principal stresses are equal)",
  "tns.calc.eigen":
    "not unique: any direction perpendicular to the other principal one (repeated stress)",
  "tns.footer":
    "The worked exercise is the professor’s (“Estado de tensión EJ1”); the theory text around it was written for this page.",

  "mat.link":
    "Material properties: tensile test and σ–ε",
  "mat.title":
    "Properties of materials",
  "mat.lead":
    "Forces and stresses, the states of stress, the tensile test and the σ–ε diagram, the limits and properties of a material, the types of material and the equations of equivalence. From the course notes “Propiedades de los materiales”.",
  "mat.s1.kicker":
    "01 — Forces",
  "mat.s1.title":
    "Forces on a solid",
  "mat.s1.p1":
    "A solid can be loaded by two kinds of force. Volume (or mass) forces act on every particle of the body: with the mean density γ = dm/dv, the force on an element is {P}·dm = {P}·γ·dv, where P is the unit force. They can be gravitational, of inertia or electromagnetic.",
  "mat.s1.p2":
    "Surface forces act on the surface of the body, as contact forces or pressure: {p}·{ds} = {F}, where p is the force per unit of surface (the pressure).",
  "mat.s2.kicker":
    "02 — Stress",
  "mat.s2.title":
    "Stress and state of stress",
  "mat.s2.p1":
    "Stresses are the mutual actions between the particles of a body, caused by the external forces. A stress is a unit effort: a force per unit of surface, in T/m², kg/cm² or kN/cm².",
  "mat.s2.p2":
    "The actions applied to one part of a structure are transmitted as stresses from point to point over the whole section. There are infinitely many states of stress, one for each point. If the body is cut by a plane, a stress appears — a vector — that depends on the position and on the orientation of the cutting plane:",
  "mat.s2.e1":
    "ρ = lim ΔP / ΔF   (ΔF → 0)",
  "mat.s2.p3":
    "ΔP is the part of the internal reaction of the left side that acts on the differential of surface ΔF. The vector ρ is not free: it is associated with a plane, and through a point pass infinitely many planes, so there are infinitely many ρ. The set of all of them is the state of stress at that point. Each material has a maximum state of stress.",
  "mat.s2.p4":
    "The stress ρ makes an angle with the plane, so it splits into a normal component σ and a tangential component τ:",
  "mat.s2.e2":
    "σ = {dN}/{dS}        τ = {dQ}/{dS}        ρ = √(σ² + τ²)",
  "mat.s2.p5":
    "Types of state of stress, according to how ρ behaves as the plane changes:",
  "mat.s2.t1":
    "Triple or spatial: intensity, direction and sense vary, and ρ can have any orientation in space.",
  "mat.s2.t2":
    "Double or plane: they vary, but ρ stays parallel to a given plane.",
  "mat.s2.t3":
    "Simple or linear: ρ stays parallel to a given direction.",
  "mat.s2.p6":
    "The stress tensor, its invariants and the principal stresses are worked in the page on the state of stress at a point.",
  "mat.s3.kicker":
    "03 — Tensile test",
  "mat.s3.title":
    "The tensile test",
  "mat.s3.p1":
    "To know the properties of a material it has to be tested. The testing machine (electric or hydraulic) has a base, a head and two or four columns much stiffer than the specimens, so that the machine does not deform instead of them, and a central piston that applies the load, in tension or in compression. Ductile materials are tested in tension; those that do not resist tension, like concrete, in compression.",
  "mat.s3.p2":
    "For metals, the simple tensile test loads a cylindrical specimen of standard dimensions with an axial force, which generates a simple state of stress. The load is applied quasi-statically, that is, very slowly, while the elongation is measured. With the pairs of values σ–ε the stress–strain diagram is drawn, from the start of the test to the rupture:",
  "mat.s3.e1":
    "σ = {F} / {A}_o        ε = Δl / {l}_o",
  "mat.s3.p3":
    "σ is the force divided by the original section {A}_o, and ε is the unit elongation, the ratio between the elongation Δl and the initial length {l}_o. They are plotted on the Y and X axes respectively.",
  "mat.s4.kicker":
    "04 — Deformation and limits",
  "mat.s4.title":
    "Elastic and plastic deformation; limits",
  "mat.s4.d1":
    "Elastic deformation: the body returns to its original shape when the effort ceases.",
  "mat.s4.d2":
    "Plastic deformation: it does not return; the body stays deformed.",
  "mat.s4.l1":
    "Proportionality limit σ_P: the stress up to which the diagram is a straight line. Above it the strains grow faster than the stress.",
  "mat.s4.l2":
    "Elasticity limit σ_E: the stress above which the deformations become permanent.",
  "mat.s4.l3":
    "Yield limit σ_Fl: where the material deforms with no appreciable increase of the load (the notes distinguish an upper and a lower yield stress).",
  "mat.s4.l4":
    "Rupture limit σ_Rot: the maximum stress the material can resist.",
  "mat.s4.p1":
    "Safety factor: the elasticity stress divided by a number ν gives the working or admissible stress:",
  "mat.s4.e1":
    "σ_adm = σ_E / ν        2 < ν < 4",
  "mat.s5.kicker":
    "05 — The diagram",
  "mat.s5.title":
    "The σ–ε diagram of a ductile metal",
  "mat.s5.fig":
    "Stress–strain diagram of a ductile steel (schematic): elastic period up to σ_E (straight up to σ_P), yield, and the anelastic period up to σ_Rot and the rupture.",
  "mat.s5.fig.sigma":
    "σ = {F}/{A}_o",
  "mat.s5.fig.eps":
    "ε = Δ{l}/{l}_o",
  "mat.s5.fig.p1":
    "elastic",
  "mat.s5.fig.p2":
    "yield",
  "mat.s5.fig.p3":
    "anelastic",
  "mat.s5.s1.t":
    "1 — Elastic phase (0 to σ_E)",
  "mat.s5.s1.d":
    "A straight line up to σ_P and a curve up to σ_E. In the straight part the strains are proportional to the stresses: Hooke’s law. At any point of the elastic phase, if the force is removed the piece returns to its original length. The stiffer the material, the steeper the line.",
  "mat.s5.s2.t":
    "2 — Plastic phase (σ_E to σ_Fl)",
  "mat.s5.s2.d":
    "The strains continue but they are permanent: once the force is removed the specimen stays deformed.",
  "mat.s5.s3.t":
    "3 — Rupture phase",
  "mat.s5.s3.d":
    "From σ_Fl the molecules move with no appreciable increase of the load: the yield period, a rearrangement, followed by the phase of maximum load and rupture. The strains become visible to the naked eye, as elongation and as necking (a reduction of the diameter). Beyond yield comes the anelastic period of large deformations, in which the stress rises up to the maximum σ_Rot, the stress of rupture, after which it falls until the specimen breaks at the strain ε_R. Necking reduces the section, so the true stress {F}/{A}_real is higher than the apparent one.",
  "mat.s5.hooke":
    "In the first phase Hooke’s law holds: stress is proportional to strain, with {E} = tan β the Young’s modulus (the slope of the straight line):",
  "mat.s6.kicker":
    "06 — Other properties",
  "mat.s6.title":
    "Stiffness, ductility, resilience, toughness, hardness",
  "mat.s6.p1":
    "Stiffness (rigidez): the property of opposing deformation; it grows with Young’s modulus E.",
  "mat.s6.p2":
    "Ductility: deformability in the plastic or anelastic period.",
  "mat.s6.p3":
    "Resilience: the capacity to give back the energy stored by deformation in the elastic period. It is the area under the curve in that period; up to σ_e it is the triangle:",
  "mat.s6.e1":
    "{U} = ½ · σ_e² / {E}",
  "mat.s6.p4":
    "Toughness (tenacidad): the capacity to absorb energy in the anelastic period of large deformations; it is the area under the curve up to rupture.",
  "mat.s6.p5":
    "Hardness: the capacity to resist mechanical actions such as punching, abrasion and cutting.",
  "mat.s6.fig":
    "Resilience: the area under the elastic part of the curve.",
  "mat.s7.kicker":
    "07 — Types of material",
  "mat.s7.title":
    "Ductile, brittle and plastic materials",
  "mat.s7.m1.t":
    "Ductile",
  "mat.s7.m1.d":
    "They follow the diagram above and go through important deformations before breaking, which lets the ruin of the structure be foreseen. Steels, aluminium.",
  "mat.s7.m2.t":
    "Brittle",
  "mat.s7.m2.d":
    "They suffer small deformations before breaking: the proportionality stress is very close to the rupture stress. Glass, plain concrete, marble.",
  "mat.s7.m3.t":
    "Plastic",
  "mat.s7.m3.d":
    "They suffer large deformations for very small increases of load, with little elasticity and large permanent deformations. Some asphalts, clay, sealing wax, and plastics at certain temperatures.",
  "mat.s8.kicker":
    "08 — Equivalence",
  "mat.s8.title":
    "Equations of equivalence",
  "mat.s8.p1":
    "Reducing to the centroid G of a section the forces on one side of it gives four characteristic efforts: the normal force N, the shear Q, the bending moment {M}_F and the torque {M}_T. If only one of them exists the loading is simple; if several, combined. In every case the material is elastic, the stresses are in the elastic range and Hooke’s law σ = {E}·ε holds.",
  "mat.s8.p2":
    "The axes: x leaves the section, and y and z are the principal directions of inertia. {M}_T lies along x, and so does the normal force N ({N}_x). The shear Q lies in the plane of the section and splits into {Q}_y and {Q}_z; the bending moment generally acts in a plane that contains neither y nor z, so it splits into {M}_Fy and {M}_Fz.",
  "mat.s8.p3":
    "The stresses are what produce them: σ is normal to the section and τ lies in its plane. For each element {dF} there are three elementary forces:",
  "mat.s8.e1":
    "along x: {dN} = σ·{dF}        along y: {dQ}_y = τ_xy·{dF}        along z: {dQ}_z = τ_xz·{dF}",
  "mat.s8.p4":
    "Integrating over the whole area F gives the equations of equivalence ({z} and {y} are the coordinates of the element of area):",
  "mat.s8.q1":
    "{N} = ∫ σ {dF}",
  "mat.s8.q2":
    "{Q}_y = ∫ τ_xy {dF}        {Q}_z = ∫ τ_xz {dF}",
  "mat.s8.q3":
    "{M}_T = ∫ (τ_xz·{y} − τ_xy·{z}) {dF}",
  "mat.s8.q4":
    "{M}_y = ∫ σ·{z} {dF}        {M}_z = ∫ σ·{y} {dF}",
  "mat.s8.note":
    "Two details of the notes. The torque is written with a plus sign, (τ_xy·{z} + τ_xz·{y}); with {y} and {z} the coordinates of {dF}, the moment of the shear forces about x is a difference. And {M}_y and {M}_z are written with τ, but they are the moments of the normal stresses σ (the signs depend on the axis convention).",
  "mat.footer":
    "Transcribed and ordered from the course notes “Propiedades de los materiales”; the diagrams were redrawn.",
  "cas.title":
    "Casio programs",
  "cas.lead":
    "Programs compatible with Casio fx-9860G, fx-9750GII and other calculators of the same family that solve support reactions, bar forces, sizing, and the section cut with its stress diagrams.",
  "cas.footer":
    "The programs are in the casio-structural-programs repository. Their numbers are checked against this site's solver; the photos show them running on an fx-9860GIII.",
  "cas.s1.kicker":
    "The programs",
  "cas.s1.title":
    "The eight programs",
  "cas.s1.intro":
    "Each one asks for its data, prints the result and, where it helps, draws it on the graph screen. Units are the course's: kg, m, kg·m and kg/cm².",
  "cas.th.name":
    "Program",
  "cas.th.dl":
    "Download",
  "cas.dl.all":
    "Download all (.zip)",
  "cas.th.does":
    "What it does",
  "cas.p.REACC":
    "Reactions of a statically determinate 3D frame fixed at A, from its loads; the section cut at the base.",
  "cas.p.SECCION":
    "The lightest IPB for a given {N}, {M}_x and {M}_y, the face, the neutral axis and the section cut drawn with its stress diagrams.",
  "cas.p.VIGACAB":
    "A beam held by a vertical cable: the cable's tension, area and diameter, the lightest IPB and the moment diagram.",
  "cas.p.TRACCION":
    "A truss bar in tension: the area it needs and the lightest IPB.",
  "cas.p.PANDEO":
    "A truss bar in compression: Euler's {I}_min, the lightest IPB and a warning when σ exceeds σ_adm.",
  "cas.p.RETIC":
    "Bar forces of a statically determinate truss, drawn on the graph screen while you load it.",
  "cas.p.PERFILES":
    "Lookup of the IPN and IPB of the course table, or the lightest one that reaches a required value.",
  "cas.p.EXCENTR":
    "An eccentric axial load on an IPN or IPB: σ at the four corners, the neutral axis and {P}_max.",
  "cas.s2.kicker":
    "Using them",
  "cas.s2.title":
    "Menus, data and the exam chain",
  "cas.s2.menus":
    "Every choice is an arrow-key menu: ▲ ▼ move the > and EXE chooses. Each item ends with a small number, and pressing that number key chooses it at once. EXIT or 0 leaves.",
  "cas.s2.chain":
    "A typical chain: VIGACAB (the cable force), then RETIC (the bar forces with that load), then TRACCION or PANDEO (size each bar); and REACC, then SECCION for a 3D column.",
  "cas.s2.vars":
    "The programs share the calculator's variables A to Z. Lists 1 to 10 are scratch for all of them except REACC, which keeps its loads in lists 11 to 21, so running another program does not erase them.",
  "cas.s3.kicker":
    "SECCION",
  "cas.s3.title":
    "The section cut on the calculator",
  "cas.s3.p1":
    "Type {N} (kg, positive in tension), {M}_x and {M}_y (kg·m) and σ_adm (0 means 1400). It tries the IPB 100 to 600 from the lightest and stops at the first whose largest |σ| passes. Then a menu shows the data, the face, the two stress diagrams and the resultant cut.",
  "cas.s3.p2":
    "It draws as the Estabilidad course (UTN FRBA) does. On face 1 the **X** axis points left and **Y** up; on face 2, **Y** points right and **X** up. The face is chosen by the larger moment: |{M}_x| ≥ |{M}_y| gives face 1. The neutral axis roots are given on the section's own **X** and **Y**. The same rule is in the guide of the section cut.",
  "cas.s3.ex":
    "The photos are example #11 of the 3D simulator (a 5 m column fixed at its base, q = 3 kN/m along +**X** and P = 2 kN along +**Y**) in kg, taking 1 kN as 100 kg: {N} = 0, {M}_x = −3750 and {M}_y = 1000 kg·m, σ_adm = 1400 kg/cm². The program picks the IPB 200 on face 1, with σ_max = 1157.89 kg/cm².",
  "cas.s3.exlink":
    "Open example #11",
  "cas.s3.guide":
    "Section cut guide",
  "cas.s3.f1":
    "The face with its axes, the neutral axis, the critical corner and σ at the four corners.",
  "cas.s3.f2":
    "σ({M}_x) beside the section: compression hatched, tension only outlined, the values at the ends.",
  "cas.s3.f3":
    "The resultant cut: the neutral axis, the two parallels through the extreme corners and the ordinates, as in step 8 of the guide.",
  "cas.sx.kicker":
    "EXCENTR",
  "cas.sx.title":
    "Eccentric Load",
  "cas.sx.p1":
    "Choose IPN or IPB, then the profile with the arrow keys (it starts at the 300) and its face. It asks for the load {P} (positive in tension), the eccentricities {e}_x (⟂ web) and {e}_y (∥ web) in cm, and σ_adm, in kN or in kg (0 takes 14 kN/cm² or 1600 kg/cm²). It shows what the load reduces to at the centroid ({N} = {P}, {M}_x = {P}·{e}_y, {M}_y = {P}·{e}_x), σ at the four corners, the neutral axis and the largest {P} the profile admits, and draws it.",
  "cas.sx.p2":
    "The example of this site's page is the default one: an IPN 300 with its strong axis along **X**, {P} = 76 kN in tension, {e}_x = 10 cm, {e}_y = 20 cm and σ_adm = 14 kN/cm². It gives {N} = 76 kN, {M}_x = 15.2 kN·m and {M}_y = 7.6 kN·m; σ_max = 13.96 kN/cm² at the corner (x = +6.25, y = +15 cm), 99.7 % of σ_adm, and {P}_max = 76.22 kN.",
  "cas.s4.kicker":
    "RETIC",
  "cas.s4.title":
    "Interactive Truss",
  "cas.s4.p1":
    "The structure appears on the graph screen as you enter it: nodes, bars, supports and loaded nodes are chosen on the drawing with the arrow keys. The result is a table of the force in each bar, with T for tension and C for compression, and a mark on the bars that need checking.",
  "cas.s4.f1":
    "The structure on the graph screen, with its numbered nodes and a pinned support.",
  "cas.s4.f2":
    "The force in each bar in kg, tension (T) or compression (C).",
  "cas.s5.kicker":
    "PERFILES",
  "cas.s5.title":
    "Profile Table",
  "cas.s5.p1":
    "Scroll the IPN or IPB series, or ask for the lightest profile that reaches a required A, S or I.",
  "cas.s5.link":
    "Web profile search",
  "cas.s5.f1":
    "An IPB 200: area, weight, Sx, Sy, Ix and Iy.",
  "cas.s6.kicker":
    "Installing",
  "cas.s6.title":
    "Getting them onto the calculator",
  "cas.s6.p1":
    "Download the .g1m files from the latest release. On the fx-9860GIII, connect the calculator by USB in mass-storage mode and copy them into the @MainMem folder; on other models, transfer them with Casio's FA-124 software as your model's manual describes. Or type a listing by hand in PRGM mode: the repository has each one as plain text.",
  "cas.s6.release":
    "Latest release on GitHub",
  "cas.s6.repo":
    "casio-structural-programs on GitHub",
  "cas.s6.note":
    "The numbers are checked against this site's solver in the repository's tests. The drawings are positioned for the calculator's 21 by 7 text screen, so a different model may need adjustments.",
  "rs.link":
    "Course summary",
  "rs.title":
    "Course summary",
  "rs.lead":
    "One page to study from: the formulas of every guide with their units and use, and the five theory questions with a model answer (the glossary's own text and figure). Each row and each question links to its guide and its definitions.",
  "rs.footer":
    "Summary of the guides of this site; the formulas are the ones of the course notes (kg and cm).",
  "rs.print":
    "Print",
  "rs.s1.kicker":
    "Formulas",
  "rs.s1.title":
    "Everything in one table",
  "rs.s1.units":
    "Units: kg and cm. J in cm⁴, W in cm³, σ and τ in kg/cm². J is ∫{y}²{dA}, so it is length⁴.",
  "rs.th.topic":
    "Topic",
  "rs.th.formula":
    "Formula",
  "rs.th.use":
    "Used for",
  "rs.t.axil":
    "Axial load",
  "rs.u.axil":
    "Stress and elongation of a bar",
  "rs.t.hooke":
    "Hooke",
  "rs.u.hooke":
    "Elastic zone of the tensile test; {E} = tg β",
  "rs.t.safety":
    "Safety factor",
  "rs.u.safety":
    "Admissible stress, 2 < ν < 4",
  "rs.t.torsion":
    "Torsion (circular)",
  "rs.u.torsion":
    "Shafts: stress, twist angle, sizing",
  "rs.t.flexion":
    "Bending",
  "rs.u.flexion":
    "Check and size beams; {W} = {J}/{y}_max",
  "rs.t.shear":
    "Shear in bending",
  "rs.u.shear":
    "Shear stress at each fibre; {S} = static moment of the area on one side",
  "rs.t.flecha":
    "Deflection",
  "rs.u.flecha":
    "Curvature of the elastic line; 5/384 simply supported + UDL, 1/48 central load, 1/3 cantilever + end load, 1/8 cantilever + UDL; for a cantilever, f = ∫M·x dx/(E·J) with x from the free end",
  "rs.t.pandeo":
    "Buckling",
  "rs.u.pandeo":
    "Compressed slender bars; c = 2, 1, 0.7, 0.5; λ = {l}_0/i, i = √({J}/{A}), σ_k = π²E/λ²",
  "rs.t.steiner":
    "Steiner",
  "rs.u.steiner":
    "Inertia about an axis parallel to the centroidal one",
  "rs.t.stress":
    "Stress state",
  "rs.u.stress":
    "Stress on any plane; principal stresses are the roots of σ³ − {I}_1σ² + {I}_2σ − {I}_3 = 0",
  "rs.s2.kicker":
    "Theory",
  "rs.s2.title":
    "The five exam questions",
  "rs.fig.stable":
    "Stable",
  "rs.fig.indiff":
    "Indifferent",
  "rs.fig.unstable":
    "Unstable",
  "def.link":
    "Definitions: course glossary",
  "def.title":
    "Definitions",
  "def.lead":
    "The definitions of every guide in one place, grouped by topic: open the ones you need, or all of them. The wording is shortened but keeps the meaning of the notes.",
  "def.footer":
    "Summarised from the guides of this site; each group links to the guide where the definition is explained and used.",
  "def.go":
    "Open the guide →",
  "def.g.pln":
    "Plane areas",
  "def.g.mat":
    "Material properties",
  "def.g.tns":
    "State of stress",
  "def.g.axl":
    "Axial load",
  "def.g.flx":
    "Bending",
  "def.g.shr":
    "Shear in bending",
  "def.g.tor":
    "Torsion",
  "def.g.fla":
    "Deflection",
  "def.g.pnd":
    "Buckling",
  "def.t.estatico":
    "Static moment",
  "def.d.estatico":
    "Product of the area of a surface by the distance from its centroid to an axis: {S}_x = ∫ {y} {dA}. It is measured in cm³. About a centroidal axis it is zero.",
  "def.t.baricentro":
    "Centroid",
  "def.d.baricentro":
    "Point whose coordinates are the static moments divided by the area: {x}_g = {S}_y / {A}, {y}_g = {S}_x / {A}. It coincides with the centre of gravity only if the body is homogeneous and of constant thickness.",
  "def.t.inercia":
    "Moment of inertia",
  "def.d.inercia":
    "Integral of each element of area times the square of its distance to an axis: {J}_x = ∫ {y}² {dA}. It is always positive and measured in cm⁴.",
  "def.t.centrifugo":
    "Product of inertia",
  "def.d.centrifugo":
    "Integral of each element of area times its two distances to the axes: {J}_xy = ∫ {x}·{y} {dA}. It can be positive, negative or zero.",
  "def.t.polar":
    "Polar moment",
  "def.d.polar":
    "Integral of each element of area times the square of its distance to a point: {J}_p = ∫ ρ² {dA} = {J}_x + {J}_y.",
  "def.t.giro":
    "Radius of gyration",
  "def.d.giro":
    "Distance {i} at which the whole area would have to be concentrated to give the same moment of inertia: {J} = {A}·{i}², that is {i} = √({J}/{A}).",
  "def.t.steiner":
    "Steiner’s theorem (parallel axes)",
  "def.d.steiner":
    "The moment of inertia about any axis equals the moment about the parallel centroidal axis plus the area times the square of the distance between the axes: {J} = {J}_g + {A}·{d}². Hence the centroidal moment is the smallest of all the parallel axes.",
  "def.t.ppales":
    "Principal axes of inertia",
  "def.d.ppales":
    "Pair of perpendicular axes about which the moment of inertia is maximum and minimum; the product of inertia about them is zero. If the two principal moments are equal (circle, square), every orthogonal pair through the centroid is principal.",
  "def.t.mppales":
    "Principal moments of inertia",
  "def.d.mppales":
    "The maximum and minimum moments of inertia, computed about the principal axes.",
  "def.t.fvol":
    "Body (mass) forces",
  "def.d.fvol":
    "They act on every particle of the body. They can be gravitational, inertial or electromagnetic.",
  "def.t.fsup":
    "Surface forces",
  "def.d.fsup":
    "They act on the surface of the body, as contact or pressure forces. The pressure {p} is the force per unit of surface.",
  "def.t.tension":
    "Stress",
  "def.d.tension":
    "Unit stress: force per unit of surface, in kg/cm², kN/cm² or T/m². It is the mutual action between the particles of the body, caused by the external forces.",
  "def.t.estado":
    "State of stress",
  "def.d.estado":
    "The set of the stresses ρ on the infinitely many planes through a point. It is triple or spatial if ρ can have any orientation, double or plane if ρ stays parallel to a plane, and simple or linear if it stays parallel to a direction.",
  "def.t.defesp":
    "Strain",
  "def.d.defesp":
    "Unit elongation: the elongation divided by the initial length, ε = Δ{l} / {l}. It has no units.",
  "def.t.defelas":
    "Elastic and plastic deformation",
  "def.d.defelas":
    "Elastic: the body returns to its original shape when the load is removed. Plastic: it does not, and stays deformed.",
  "def.t.hooke":
    "Hooke’s law",
  "def.d.hooke":
    "In the straight part of the stress–strain diagram the stresses are proportional to the strains: σ = {E}·ε. Young’s modulus {E} is the slope of the line.",
  "def.t.sp":
    "Proportionality limit σ_P",
  "def.d.sp":
    "Stress up to which the stress–strain diagram is a straight line. Above it, the strains grow faster than the stress.",
  "def.t.se":
    "Elastic limit σ_E",
  "def.d.se":
    "Stress above which the deformations become permanent.",
  "def.t.sfl":
    "Yield limit σ_Fl",
  "def.d.sfl":
    "Stress at which the material deforms with no appreciable increase of the load.",
  "def.t.srot":
    "Ultimate limit σ_Rot",
  "def.d.srot":
    "Maximum stress the material can resist.",
  "def.t.seguridad":
    "Safety factor",
  "def.d.seguridad":
    "Number ν (2 to 4 in the notes) by which the elastic limit is divided to get the admissible stress: σ_adm = σ_E / ν.",
  "def.t.rigidez":
    "Stiffness",
  "def.d.rigidez":
    "Property of opposing deformation; it grows with Young’s modulus {E}.",
  "def.t.ductilidad":
    "Ductility",
  "def.d.ductilidad":
    "Ability to deform in the plastic or inelastic period.",
  "def.t.resiliencia":
    "Resilience",
  "def.d.resiliencia":
    "Capacity to give back the energy stored by deformation in the elastic period. It is the area under the stress–strain curve in that period: up to σ_e it is {U} = ½·σ_e² / {E}.",
  "def.t.tenacidad":
    "Toughness",
  "def.d.tenacidad":
    "Capacity to absorb energy in the inelastic or large-deformation period. It is the area under the stress–strain curve up to rupture.",
  "def.t.dureza":
    "Hardness",
  "def.d.dureza":
    "Capacity to resist mechanical actions such as punching, abrasion and cutting.",
  "def.t.tipos":
    "Ductile, brittle and plastic material",
  "def.d.tipos":
    "Ductile: it deforms a lot before breaking, so the failure can be foreseen (steels, aluminium). Brittle: it deforms little before breaking, with σ_P very close to σ_Rot (glass, plain concrete, marble). Plastic: large deformations for very small load increments, with little elasticity (some asphalts, clay).",
  "def.t.tensor":
    "Stress tensor",
  "def.d.tensor":
    "The stresses on three perpendicular planes through a point: each plane gives one normal and two shear stresses. It is symmetric (τ_xy = τ_yx, …) and has six independent components.",
  "def.t.vector":
    "Stress vector",
  "def.d.vector":
    "ρ = {T}·{n}: the tensor applied to the normal {n} of the plane. Its component along {n} is the normal stress σ and what is left is the shear stress τ, with |ρ|² = σ² + τ².",
  "def.t.invariantes":
    "Invariants",
  "def.d.invariantes":
    "{I}_1, {I}_2 and {I}_3: combinations of the tensor components that do not change when the axes are rotated. They are the symmetric functions of the principal stresses.",
  "def.t.tppales":
    "Principal stresses and planes",
  "def.d.tppales":
    "The principal planes are the three perpendicular planes on which the shear stress is zero; the normal stress on them is a principal stress. They are the roots of σ³ − {I}_1·σ² + {I}_2·σ − {I}_3 = 0.",
  "def.t.clasif":
    "Classification of the state",
  "def.d.clasif":
    "Triple or spatial if {I}_3 ≠ 0; double or plane if {I}_3 = 0 and {I}_2 ≠ 0; simple or uniaxial if only {I}_1 ≠ 0.",
  "def.t.fsimple":
    "Simple and pure bending",
  "def.f.fsimple":
    "A segment of beam between two sections: the forces on each side reduce, at the centroid, to a bending couple. In pure bending it is the same M on both faces (equal and opposite); in bending and shear there is also the shear force Q, and the moment changes along the segment (M on one face, M + dM on the other, dM = Q·dx).",
  "def.fig.nonuniform":
    "σ not uniform",
  "def.fig.pure":
    "Pure bending",
  "def.fig.shear":
    "Bending and shear",
  "def.f.hooke":
    "Hooke’s zone: the straight part of the stress–strain diagram, with slope E = tg β.",
  "def.f.rigidez":
    "The steeper the line (the larger E), the stiffer the material.",
  "def.f.sp":
    "σ_P: where the straight part of the diagram ends.",
  "def.f.se":
    "σ_E: the end of the elastic period. The green line, up to σ_P, is the proportional part (Hooke); between σ_P and σ_E the curve bends away from it: proportionality is lost although the strain is still recovered.",
  "def.f.sfl":
    "σ_Fl: the yield stretch, where the strain grows with no appreciable increase of the load.",
  "def.f.srot":
    "σ_Rot: the highest stress of the curve.",
  "def.f.seguridad":
    "The admissible stress σ_adm = σ_E / ν stays below σ_E and also below σ_P (here ν = 2): the structure works on the straight, proportional part of the diagram, where Hooke’s law holds.",
  "def.f.defelas":
    "In the elastic zone the strain is recovered; in the plastic one, unloading along a parallel to the straight line leaves a permanent strain.",
  "def.f.ductilidad":
    "Ductility: the plastic period, from the elastic limit σ_E to the rupture. The shaded region under the curve marks that period; what measures ductility is its width on the ε axis, the strain the material can take (not the area, which is the energy).",
  "def.f.resiliencia":
    "Resilience: the area under the curve in the elastic period, U = ½·σ_e² / E.",
  "def.f.tenacidad":
    "Toughness: the area under the whole curve, up to rupture.",
  "def.f.tipos":
    "Ductile: a lot of strain before breaking. Brittle: it breaks with little strain, with σ_P very close to σ_Rot.",
  "def.fig.elastic":
    "elastic",
  "def.fig.plastic":
    "plastic",
  "def.fig.permanent":
    "permanent strain",
  "def.fig.ductile":
    "Ductile",
  "def.fig.brittle":
    "Brittle",
  "def.f.plano":
    "Left, the beam seen from the side: the bending plane (shaded, the plane of the drawing) contains the axis of the bar and the load. Right, the section A–A: the bending plane, seen edge-on, is the line of forces.",
  "def.f.normal":
    "Normal (straight) bending: the line of forces coincides with a principal axis of inertia of the section. Oblique bending: it forms an angle α with it.",
  "def.fig.plane":
    "Bending plane",
  "def.fig.forceline":
    "Line of forces",
  "def.fig.straight":
    "Normal (straight) bending",
  "def.fig.oblique":
    "Oblique bending",
  "pnd.fig.back":
    "goes back to straight",
  "pnd.fig.stays":
    "stays deviated",
  "pnd.fig.grows":
    "keeps deforming",
  "pnd.fig.axis":
    "axis of the bar",
  "pnd.fig.pinned":
    "pinned",
  "pnd.fig.guided":
    "guided along the axis",
  "pnd.fig.nolateral":
    "no lateral forces",
  "def.f.equil":
    "The bar loaded with F and pushed by a lateral load H: when H stops it goes back to straight (F < F_k), stays deviated (F = F_k) or keeps deforming (F > F_k).",
  "def.f.fk":
    "F against the lateral deflection δ: the straight position is stable below F_k and unstable above it; at F_k the bar can stay in any deviated position.",
  "def.f.esbeltez":
    "Euler’s hyperbola: the larger the slenderness λ, the lower the critical stress σ_k.",
  "def.f.l0":
    "The four end conditions with the buckled shape of the bar: l_0 = c·l is the distance between two inflection points (c = 2, 1, 0.7 and 0.5).",
  "def.f.hipotesis":
    "Euler’s ideal bar: pinned at one end, guided along the axis at the other, with the compressive force exactly on the axis and no lateral forces.",
  "def.f.en":
    "The neutral axis is the fibre that keeps its length when the beam bends: above it the fibres shorten (compression), below they lengthen (tension), and σ is zero on it.",
  "def.fig.na":
    "N.A.",
  "def.fig.compression":
    "Compression",
  "def.fig.tension":
    "Tension",
  "def.fig.shortens":
    "shortens",
  "def.fig.lengthens":
    "lengthens",
  "def.fig.planedraw":
    "(the plane of the drawing)",
  "def.fig.section":
    "Section A–A",
  "def.f.estatico":
    "The static moment adds up each element of area dA times its distance y to the axis: S_x = ∫ y dA.",
  "def.f.baricentro":
    "The centroid G: its coordinates x_g and y_g are the static moments divided by the area.",
  "def.f.inercia":
    "Each element adds dA·y²: one far from the axis weighs much more than one near it.",
  "def.f.centrifugo":
    "Each element adds dA·x·y, with its two distances; depending on the quadrant it can be positive or negative.",
  "def.f.polar":
    "The distance ρ to the point O satisfies ρ² = x² + y², so J_p = J_x + J_y.",
  "def.f.giro":
    "If the whole area A were concentrated at the distance i from the axis it would give the same moment: J = A·i².",
  "def.f.steiner":
    "Steiner: the inertia about the axis x, at distance d from the centroidal axis x_g, is J_x = J_g + A·d².",
  "def.f.ppales":
    "The principal axes 1 and 2 through the centroid, perpendicular and turned an angle α from x, y: the product of inertia about them is zero.",
  "def.f.mppales":
    "The principal moments J_1 and J_2 are the maximum and the minimum of the moments of inertia about axes through the centroid.",
  "def.fig.far":
    "far from the axis: much more",
  "def.fig.near":
    "near the axis: little",
  "def.fig.conc":
    "A concentrated",
  "def.f.htor":
    "Circular shaft: τ grows linearly with ρ, from 0 at the centre to τ_max at the edge.",
  "def.f.jour":
    "Rectangular section: τ is parabolic, 0 at the edges and τ_max = 3Q/(2A) at the neutral axis (E.N.). S is the shaded area above the fibre studied and s its width.",
  "rs.th.see":
    "Guide and definitions",
  "rs.guide":
    "Guide",
  "rs.s2.see":
    "See it in the glossary →",
  "nav.tools":
    "Tools",
  "nav.study":
    "Study",
  "nav.exams":
    "Exams",
  "nav.contents": "Contents",
  "home.title": "Sagitta",
  "home.intro":
    "A study platform for the Estabilidad course at UTN FRBA.",
  "home.r.sim":
    "Simulators with internal force diagrams: 2D Frames and Trusses (N, Q, M diagrams) and 3D (stresses on a section).",
  "home.r.guides":
    "Step-by-step study guides, one for each topic of the course.",
  "home.r.exams":
    "Practice exams and quizzes, graded instantly with justified answers.",
  "home.r.study":
    "A summary, a glossary and the theory questions of the exams.",
  "explore.title": "All pages",
  "explore.simulator": "Internal Force Diagrams",
  "explore.guides.desc": "Step-by-step study guides, one per topic of the course.",
  "explore.exams.desc": "Practice exams and quizzes, graded instantly with justified answers.",
  "explore.tools.desc": "Simulators, the profile table and the Casio programs.",
  "explore.study.desc": "Summary, glossary and theory questions for the exam.",
  "def.f.cpuro":
    "Two plates joined by a rivet and pulled apart by P: the rivet is cut along the plane between the plates (Q = P) and the stress is taken as uniform over its cross-section A, τ = Q / A.",
  "def.f.corte":
    "In the cut A–A, the rest of the beam on the left pushes down on the left part with a force Q that balances the reaction R; on the right part, the same Q acts upwards (equal and opposite).",
  "def.f.cauchy":
    "Cauchy: on two perpendicular planes the shear stresses τ_xy and τ_yx are equal; both arrows point towards the common edge (here the top right) or both away from it.",
  "def.f.resbal":
    "Stacked planks that are not joined slide on each other when the beam bends (the ends are staggered); if they are joined, the sliding stresses τ_L on the horizontal planes hold them together. They exist at every fibre.",
  "def.fig.rivet":
    "rivet",
  "def.fig.shearplane":
    "shear plane",
  "def.fig.areaA":
    "area A of the rivet",
  "def.fig.unbonded":
    "not joined: they slide",
  "def.fig.bonded":
    "joined: τ_L holds them",
  "def.f.tensor":
    "The tensor: on each of the three faces of an element at the point there is one normal stress (red) and two shear stresses (teal), all starting at the centre of the face. By reciprocity τ_xy = τ_yx, τ_yz = τ_zy and τ_xz = τ_zx, so there are six independent components.",
  "def.f.vector":
    "The stress vector ρ on a plane of normal n: it splits into the normal stress σ (along n) and the shear stress τ (in the plane), |ρ|² = σ² + τ².",
  "def.f.invariantes":
    "The invariants do not change when the axes are turned. On Mohr’s circle of a plane state this is seen for I_1: when the diameter turns from the axes x, y to x′, y′ its centre (σ_x + σ_y)/2 does not move, so σ_x + σ_y = σ_x′ + σ_y′ (nor does the radius).",
  "def.f.tppales":
    "On the principal planes there is no shear stress: only σ_1, σ_2 and σ_3 remain, along the principal directions.",
  "def.f.clasif":
    "By the number of nonzero principal stresses: triple (three, I_3 ≠ 0), double (two, I_3 = 0 and I_2 ≠ 0, a plane state) and simple (one, only I_1 ≠ 0, uniaxial).",
  "def.fig.axes":
    "axes x, y",
  "def.fig.axesTurned":
    "axes turned x′, y′",
  "def.fig.triple":
    "Triple (spatial)",
  "def.fig.double":
    "Double (plane)",
  "def.fig.simple":
    "Simple (uniaxial)",
  "def.fig.onlyI1":
    "only I_1 ≠ 0",
  "def.d.fsimple":
    "Simple bending: the forces on both sides of the section reduce, at its centroid, to two couples normal to the plane of the section, with or without shear. Without shear it is pure bending; with shear, bending and shear.",
  "def.t.plano":
    "Bending plane and line of forces",
  "def.d.plano":
    "The bending plane is the plane in which the bending couples act. The line of forces is the trace of that plane with the plane of the section.",
  "def.t.normal":
    "Normal and oblique bending",
  "def.d.normal":
    "It is normal (straight) if the line of forces coincides with a principal axis of inertia of the section, and oblique if it forms an angle α with it.",
  "def.t.en":
    "Neutral axis (N.A.)",
  "def.d.en":
    "Fibre that does not change length in bending and therefore carries no stress (σ = 0). It is a centroidal axis of the section.",
  "def.t.w":
    "Section modulus {W}",
  "def.d.w":
    "{W} = {J} / {v}, with {v} the distance from the neutral axis to the farthest fibre. The maximum stress is σ_max = {M} / {W}. It is measured in cm³.",
  "def.t.cpuro":
    "Pure shear",
  "def.d.cpuro":
    "It occurs, exactly or approximately, in shearing and in rivets or bolts joining plates: the stress is taken as uniform over the resisting area {A}, τ = {Q} / {A}.",
  "def.t.corte":
    "Shear force {Q}",
  "def.d.corte":
    "Projection, perpendicular to the axis of the bar, of the resultant of all the forces on the left of the section. On the right it is equal and opposite.",
  "def.t.cauchy":
    "Cauchy’s theorem",
  "def.d.cauchy":
    "On two perpendicular planes, the components of the shear stresses normal to their common edge are equal, and both point towards the edge or both away from it: τ_xy = τ_yx.",
  "def.t.resbal":
    "Sliding stresses",
  "def.d.resbal":
    "Shear stresses on the horizontal planes of a beam under shear and moment: shear on vertical planes implies shear on horizontal planes, and vice versa. They are present in all fibres.",
  "def.t.jour":
    "Jourawski–Colignon formula",
  "def.d.jour":
    "τ_m = {Q}·{S}_x / ({J}_x·{s}): mean value of the shear stress along a cut of width {s}. {S}_x is the static moment, about the neutral axis, of the part of the section on one side of the cut.",
  "def.t.tsimple":
    "Simple torsion and torque",
  "def.d.tsimple":
    "A solid is in simple torsion if the forces on one side of the section reduce to a single couple in the plane of the section. Its moment {M}_t is the torque.",
  "def.t.htor":
    "Hypotheses of circular torsion",
  "def.d.htor":
    "The geometric axis stays straight, the other longitudinal fibres become helices, and each cross-section stays plane and perpendicular to the axis: it only rotates about its centre. So τ is proportional to the distance ρ from the centre, zero at the centre and maximum at the edge.",
  "def.t.g":
    "Shear modulus {G}",
  "def.d.g":
    "It links the distortion to the shear stress (Hooke’s law in shear). It is measured in kg/cm² and {G} = 0.385·{E}, close to 0.4·{E} for steel.",
  "def.t.unitario":
    "Twist per unit length",
  "def.d.unitario":
    "φ/{l} = {M}_t / ({G}·{J}_0): angle of twist per unit length. The product {G}·{J}_0 is the torsional rigidity.",
  "def.t.axil":
    "Simple tension or compression",
  "def.d.axil":
    "A bar works like this when the load is applied at the centroid and equals {N} over the whole section, with {Q} = {M}_f = {M}_t = 0. The stress is uniform: σ = {N} / {A}.",
  "def.t.stvenant":
    "Saint-Venant’s principle",
  "def.d.stvenant":
    "Far from the ends, the section normal to the axis stays plane and parallel to itself after the deformation, so there is no stress concentration.",
  "def.f.stvenant":
    "A bar pulled by loads applied at a point: close to each end (a distance of about the size {h} of the section) the stress σ is not uniform and peaks under the load; farther away it is uniform, σ = {N} / {A}. Only the resultant {N} matters there, not how the load was applied.",
  "def.t.equil":
    "Stable, indifferent and unstable equilibrium",
  "def.d.equil":
    "With {F} < {F}_k, when the transverse load {H} stops the bar goes back to its straight position (stable). With {F} = {F}_k it stays in the deviated position (indifferent). With {F} > {F}_k it keeps deforming until it breaks (unstable).",
  "def.t.fk":
    "Critical buckling load {F}_k",
  "def.d.fk":
    "Value of the force at which buckling starts; it corresponds to indifferent equilibrium. According to Euler, {F}_k = π²·{E}·{J}_min / (c²·{l}²).",
  "def.t.esbeltez":
    "Slenderness λ",
  "def.d.esbeltez":
    "λ = {l}_0 / {i}_min. The larger the slenderness, the smaller the critical stress σ_k = π²·{E} / λ² (Euler hyperbola).",
  "def.t.l0":
    "Equivalent length and coefficient {c}",
  "def.d.l0":
    "{l}_0 = {c}·{l} is the distance between two consecutive inflection points of the deformed bar. {c} is 2, 1, 0.7 and 0.5 for cantilever, pinned, fixed–pinned and fixed–fixed.",
  "def.t.hipotesis":
    "Euler’s hypotheses",
  "def.d.hipotesis":
    "Both ends pinned, without friction, one of them guided along the axis of the bar; the compressive force acts exactly on the axis; the material is elastic and homogeneous ({E} constant); no lateral forces act.",
  "def.t.curvatura":
    "Curvature",
  "def.d.curvatura":
    "1/ρ = {M} / ({E}·{J}): inverse of the radius of curvature ρ of the axis of the beam.",
  "def.t.flecha":
    "Deflection and elastic line",
  "def.d.flecha":
    "The elastic line is the shape the axis of the beam takes when it bends. Integrating its equation once gives the slope θ({z}) and twice, the deflection {y}({z}), the displacement of the axis.",
  "qt.link":
    "Theory questions with justified answers",
  "qt.title":
    "Theory questions",
  "qt.lead":
    "Questions of the model exams, with justified answers. One at a time, as they come up.",
  "qt.footer":
    "The question is the professor’s; the explanation, the figure and the example are ours (the example is recomputed, it is not in the notes).",
  "qt.stmt.kicker":
    "Question",
  "qt.stmt.title":
    "Static moments about a centroidal axis",
  "qt.stmt.q":
    "What relation is there between the static moments of the areas {F}_1 and {F}_2 about the axis {y}_G that contains the centroid? ({F} is the area, as in the exam. In the figure {F}_1 is a quarter of the rectangle and {F}_2 the rest, so {F}_1 = {F}_2 / 3; the axis {y}_G goes through the centroid of the whole rectangle.)",
  "qt.ans.kicker":
    "Answer",
  "qt.ans.title":
    "Equal in absolute value, opposite in sign",
  "qt.ans.p1":
    "The two static moments are equal in absolute value and of opposite sign, so they add up to zero:",
  "qt.ans.reason":
    "The reason in one line: {y}_G goes through the centroid of the whole figure, and the static moment of the whole figure about an axis through its centroid is zero, so {S}({F}_1) + {S}({F}_2) = 0.",
  "qt.ans.p2":
    "It holds however the figure is split into {F}_1 and {F}_2, and for any axis through the centroid, {x}_G included.",
  "qt.ans.p3":
    "The exam gives no measurements, and none are needed: it asks for a relation, not a number. The only fact used is that {y}_G goes through the centroid. The proportion {F}_1 = {F}_2 / 3 is read from the drawing; it is not data of the problem, and the answer would be the same for any other split. The numbers below only illustrate it.",
  "qt.why.kicker":
    "In general",
  "qt.why.title":
    "The derivation",
  "qt.why.p1":
    "The static moment of an area about an axis is {S} = ∫ {x} {dA}, with {x} measured from that axis. About an axis through the centroid the whole figure has {S} = 0: that is the definition of the centroid ({x}_g = {S} / {A}).",
  "qt.why.p2":
    "The figure is {F}_1 plus {F}_2 and a moment is a sum over the area, so {S}({F}_1) + {S}({F}_2) = {S} of the whole figure = 0.",
  "qt.why.p3":
    "Signs: the sign of each moment is the side of the axis where the centroid of that part lies. The centroid of {F}_1 is to the left of {y}_G ({x} < 0, negative moment) and the centroid of {F}_2 to the right ({x} > 0, positive moment), so they can cancel. ({y}_G may cross a part, as it crosses {F}_2 in the figure.)",
  "qt.why.p4":
    "As area times distance, {S} = {F}·{d}, with {d} the distance from the centroid of each part to the axis. Equal moments in absolute value mean:",
  "qt.why.p5":
    "The areas are not equal in general: the part with less area has its centroid farther from the axis. In the exam’s figure {F}_1 = {F}_2 / 3, so {d}_1 = 3·{d}_2.",
  "qt.ex.kicker":
    "Example",
  "qt.ex.title":
    "An example that shows it",
  "qt.ex.p1":
    "Rectangle of 10 cm × 4 cm. {F}_1 is its left quarter (2.5 cm wide) and {F}_2 the remaining 7.5 cm. {y}_G is the vertical line through the centroid of the whole rectangle, 5 cm from each side, so it crosses {F}_2.",
  "qt.ex.r":
    "{F}_1 = 10 cm², {d}_1 = 3.75 cm → {S}_1 = −37.5 cm³\n{F}_2 = 30 cm² = 3·{F}_1, {d}_2 = 1.25 cm = {d}_1 / 3 → {S}_2 = +37.5 cm³\n{S}_1 + {S}_2 = 0",
  "qt.fig":
    "The exam’s figure: a rectangle with {F}_1 (/ hatching, its left quarter) and {F}_2 (\\ hatching, the other three quarters), and the axis {y}_G through the centroid G of the whole rectangle. {G}_1 and {G}_2 are the centroids of the parts and {d}_1, {d}_2 their distances to {y}_G: {F}_1·{d}_1 = {F}_2·{d}_2 = 37.5 cm³.",
  "qt.defs":
    "See static moment and centroid in the glossary",
  "qt.exam.kicker":
    "For the exam",
  "qt.exam.title":
    "How to write it",
  "qt.exam.p":
    "“Since {y}_G passes through the centroid, the static moment of the whole figure about it is zero. Therefore the static moments of {F}_1 and {F}_2 are equal in absolute value and of opposite sign: {S}({F}_1) = −{S}({F}_2).”",
} as const;

export type TranslationKey = keyof typeof EN;

const ES: Record<TranslationKey, string> = {
  "language.switch_aria": "Cambiar a inglés",

  "app.title": "Diagramas de Esfuerzos Característicos",
  "app.reset": "Reiniciar",
  "app.export_svg": "Exportar SVG",
  "tb.history": "Historial",
  "tb.undo": "Deshacer",
  "tb.redo": "Rehacer",
  "tb.export": "Exportar",
  "tb.view": "Vista",
  "tb.scale": "Escala",
  "app.export_png": "Exportar PNG",
  "app.share": "Compartir",
  "app.share_copied": "¡Enlace copiado!",
  "app.share_title": "Copiar un enlace a este modelo",
  "app.error_unstable":
    "⚠ Modelo inestable o singular — verificá los vínculos y la conectividad. No es posible calcular los diagramas.",

  "controls.show": "Mostrar:",
  "controls.reactions": "Reacciones",
  "controls.loads": "Cargas",
  "controls.values": "Valores",
  "controls.grid": "Grilla",
  "controls.member_labels": "Barras",
  "controls.dimensions": "Cotas",
  "controls.scale": "Escala:",

  "preset.examples": "Ejemplos ▾",
  "preset.cat_beams": "Vigas",
  "preset.cat_frames": "Pórticos",
  "preset.cat_trusses": "Reticulados",
  "preset.simply_supported": "Viga simplemente apoyada",
  "preset.cantilever": "Ménsula",
  "preset.portal_fixed": "Pórtico (empotrado)",
  "preset.three_hinged": "Arco de tres rótulas",
  "preset.two_bay": "Pórtico de dos vanos",
  "preset.portico_reticulado": "Pórtico + Reticulado",
  "preset.reticulado_r2": "Reticulado simple",
  "preset.portico_r3": "Pórtico articulado",
  "preset.l_frame_hinge": "Pórtico en L con rótula",
  "preset.l_frame_overhang": "Pórtico en L con voladizo",
  "preset.two_column_portal": "Pórtico de dos columnas",
  "preset.truss_wall": "Reticulado en muro",
  "preset.truss_cantilever": "Reticulado con voladizo",
  "preset.truss_tower": "Reticulado en torre",
  "preset.truss_triangular": "Reticulado triangular",
  "preset.truss_three_panel": "Reticulado de tres paños triangular",
  "preset.symmetric_truss": "Reticulado simétrico",
  "preset.fixed_beam_hinge_overhang": "Viga empotrada con rótula y voladizo",
  "preset.fixed_beam_udl_hinge": "Viga empotrada (distribuida + rótula)",
  "preset.t_frame_fixed": "Pórtico en T (empotrado)",
  "preset.symmetric_two_bay": "Pórtico simétrico de dos vanos",
  "preset.portal_moment": "Pórtico con momento",
  "preset.z_frame": "Pórtico en Z (rodillo en el techo)",
  "preset.l_frame_hinge_inclined": "Pórtico en L con rótula (carga inclinada)",
  "preset.asymmetric_portal_overhang": "Pórtico asimétrico con voladizo",
  "preset.wall_truss_two_panel": "Reticulado en muro (2 paños)",
  "preset.beam_ipb300_check": "Viga IPB 300 (verificación)",
  "preset.truss_cable_beam": "Reticulado + cable + viga (dimensionado)",
  "preset.truss_cable_beam_ipb260": "Reticulado + cable + viga IPB 260 (verificación y dimensionado)",
  "preset.truss_two_triangles": "Reticulado con apoyo móvil + fijo (dimensionado IPB)",

  "forces.member": "Barra",
  "forces.state": "Estado",
  "forces.tension": "Tracción",
  "forces.compression": "Compresión",
  "forces.zero": "Nula",

  "results.unavailable": "Resolvé el modelo para ver los resultados.",
  "results.section.member_forces": "Esfuerzos en barras",
  "results.section.reactions": "Reacciones de apoyo",
  "results.section.displacements": "Desplazamientos nodales",
  "results.section.equilibrium": "Verificación de equilibrio",
  "results.node": "Nodo",
  "results.column.q": "Q",
  "results.column.m": "M",
  "results.rx": "Rx",
  "results.ry": "Ry",
  "results.m": "M",
  "results.ux": "ux (mm)",
  "results.uy": "uy (mm)",
  "results.theta": "θ (rad)",
  "results.tip.node": "Identificador del nodo",
  "results.tip.ux": "Desplazamiento horizontal (X global), en milímetros",
  "results.tip.uy": "Desplazamiento vertical (Y global), en milímetros",
  "results.tip.theta": "Giro del nodo, en radianes",
  "results.peak_at": "máx. en x =",
  "results.eq_fx": "ΣFx",
  "results.eq_fy": "ΣFy",
  "results.eq_m": "ΣM",
  "results.eq_ok": "≈ 0 ✓",
  "results.eq_fail": "≠ 0 ✗",

  "editor.tab.nodes": "nodos",
  "editor.tab.members": "barras",
  "editor.tab.loads": "cargas",
  "editor.tab.material": "material",
  "editor.tab.results": "resultados",

  "editor.nodes.id": "ID",
  "editor.nodes.x": "x",
  "editor.nodes.y": "y",
  "editor.nodes.support": "Vínculo",
  "editor.nodes.support_free": "Libre",
  "editor.nodes.support_pinned": "Articulado",
  "editor.nodes.support_fixed": "Empotrado",
  "editor.nodes.support_roller_v": "Apoyo simple (V)",
  "editor.nodes.support_roller_h": "Apoyo simple (H)",
  "editor.nodes.add": "+ Agregar nodo",

  "editor.members.id": "ID",
  "editor.members.from": "Desde",
  "editor.members.to": "Hasta",
  "editor.members.hinge_i": "Rótula i",
  "editor.members.hinge_j": "Rótula j",
  "editor.members.add": "+ Agregar barra",

  "editor.loads.force_unit": "Unidad de fuerza:",
  "editor.loads.type_nodal": "Nodal",
  "editor.loads.type_mpoint": "Punto en barra",
  "editor.loads.type_mudl": "Carga distribuida",
  "editor.loads.node": "Nodo",
  "editor.loads.fx": "fx",
  "editor.loads.fy": "fy",
  "editor.loads.moment": "m (momento)",
  "editor.loads.member": "Barra",
  "editor.loads.dist": "dist (desde n1)",
  "editor.loads.gx": "gx (global)",
  "editor.loads.gy": "gy (global)",
  "editor.loads.remove": "✕ quitar",
  "editor.loads.add": "+ Agregar carga",

  "editor.members.section": "Sección",
  "editor.members.self_weight": "Peso propio",
  "editor.members.self_weight_hint":
    "Suma el peso propio de la barra (kg/m del perfil) como carga distribuida; necesita un perfil o un dimensionado",
  "editor.section.none": "— (solo análisis)",
  "editor.section.cable": "Cable",
  "editor.section.size": "Dimensionar (el más liviano que cumple)",
  "editor.section.verify": "Verificar perfil",
  "editor.material.sigma_adm": "σ adm",
  "editor.material.sigma_note":
    "Lo usa la pestaña de resultados para las barras con sección (verificar un perfil, dimensionarlo o dimensionar un cable). Fuerzas en kg y longitudes en m dan kg/cm²; E queda en kg/m² (acero: 2,1e10).",
  "checks.title": "Verificación y dimensionado",
  "checks.self_weight": "Peso propio sumado a los apoyos y a las demás barras (la propia viga se verifica / dimensiona solo con las cargas)",
  "checks.d_min_long": "Diámetro mínimo del cable",
  "checks.d_adopted": "adoptar",
  "checks.deflection": "Flecha máxima f (solo la flexión de la barra, respecto de la cuerda entre sus extremos)",
  "checks.no_sigma": "Cargá σ adm en la pestaña Material para hacer las verificaciones.",
  "checks.member": "Barra",
  "checks.profile": "Perfil",
  "checks.result": "Resultado",
  "checks.pass": "✓ cumple",
  "checks.fail": "✗ no cumple",
  "checks.lightest": "El más liviano que cumple",
  "checks.none": "ninguno de la tabla",
  "checks.unloaded": "sin carga: cualquier perfil",
  "checks.cable": "Cable",
  "checks.cable_bending":
    "tiene flexión o corte: no es un cable (ponele rótulas en los dos extremos)",
  "checks.not_converged":
    "La iteración del peso propio no convergió: los perfiles pueden estar desactualizados.",
  "checks.note_hyperstatic":
    "Los esfuerzos son los del modelo actual; en una estructura hiperestática cambian al aplicar el perfil, así que verificá de nuevo después de asignarlo.",
  "editor.section.aria": "Sección de la barra",
  "checks.not_tension": "no está a tracción: un cable no resiste compresión",
  "checks.note_buckling":
    "Se verifica σ = N/A + M/W; las barras comprimidas además deben quedar por debajo de la carga crítica de pandeo de Euler P_cr = π²·E·Iy/L² (extremos articulados, eje débil, coeficiente de seguridad 1).",

  "editor.material.note":
    "Las propiedades del material solo afectan a las estructuras hiperestáticas. Para estructuras isostáticas, los resultados son independientes de E, A, I.",

  "theme.label": "Tema:",

  "settings.title": "Configuración",
  "settings.section.colors": "Colores",
  "settings.section.diagrams": "Diagramas",
  "settings.section.interface": "Interfaz",
  "settings.reset": "Restaurar valores",
  "settings.high_contrast": "Alto contraste",
  "settings.section.preferences": "Preferencias",
  "settings.remember_work": "Recordar mi trabajo",
  "settings.show_load_units": "Unidades en cargas",
  "settings.snap": "Ajuste de grilla (m)",
  "settings.on": "Sí",
  "settings.off": "No",
  "settings.language": "Idioma",
  "settings.theme": "Tema",
  "settings.color.loads": "Cargas",
  "settings.color.reactions": "Reacciones",
  "settings.color.members": "Barras",
  "settings.color.nodes": "Nodos",
  "settings.color.labels": "Etiquetas",
  "settings.color.grid": "Grilla",
  "settings.color.dimensions": "Líneas de cota",
  "settings.color.background": "Fondo",
  "settings.color.n_tension": "N — tracción",
  "settings.color.n_compression": "N — compresión",
  "settings.color.shear": "Cortante (Q)",
  "settings.color.moment": "Momento (M)",

  "settings.sign_convention": "Convención de signos",
  "settings.sign_convention.argentina": "Argentina",
  "settings.sign_convention.international": "Internacional",

  "github.aria": "Ver código fuente en GitHub",

  "footer.description":
    "Simulador interactivo desarrollado como apoyo didáctico en el marco de la cátedra de Estabilidad de la UTN – FRBA.",
  "footer.also": "Ver también:",
  "footer.relax_teaser": "Teoría de Campos",
  "footer.kinelab_teaser": "Mecánica Técnica",
  "footer.resonara_teaser": "Electrotécnica I",

  "nav.guides": "Guías",

  "f3d.title": "Esfuerzos Característicos y Corte 3D",
  "f3d.link": "Esfuerzos Característicos y Corte 3D",
  "f3d.reset": "Reiniciar",
  "f3d.peak": "|σ| máximo: barra {member} ({profile}), {pct} % de σ adm — {where}",
  "f3d.peak.node_fixed": "en el empotramiento {node}",
  "f3d.peak.node_pinned": "en el apoyo {node}",
  "f3d.peak.node_free": "en la unión {node}",
  "f3d.peak.inside": "dentro de la barra, a {dist} m de {node} (no en un nodo: hay que buscar el máximo interior)",
  "f3d.peak.constant": "igual a lo largo de toda la barra",
  "f3d.fullscreen.enter": "Pantalla completa",
  "f3d.fullscreen.exit": "Salir de pantalla completa",
  "f3d.panel.hide": "Ocultar el panel de nodos / barras / cargas",
  "f3d.panel.show": "Mostrar el panel de nodos / barras / cargas",
  "f3d.example.t_frame": "#1 Pórtico T 3D (empotrado)",
  "f3d.example.t_frame_kg": "#2 Pórtico T 3D (empotrado)",
  "f3d.example.t_frame_qy": "#3 Pórtico T 3D (empotrado)",
  "f3d.example.frame_right_beam": "#4 Pórtico 3D (empotrado)",
  "f3d.example.frame_overhang": "#5 Pórtico 3D (empotrado) · σ máx dentro de la barra",
  "f3d.example.l_torsion": "#8 Pórtico en L espacial (torsión)",
  "f3d.example.eccentric_tension": "#7 Tracción excéntrica en IPN 300 (P_z máx)",
  "f3d.example.cantilever_kg": "#6 Voladizo IPN 320 (longitud máx)",
  "f3d.example.column_kg": "#9 Columna 3D (empotrada)",
  "f3d.example.column_overhang": "#10 Columna 3D con voladizo en IPN 200 (P máx)",
  "f3d.example.column_q_p": "#11 Columna 3D empotrada, q + P (kN)",
  "f3d.diagram": "Diagrama:",
  "f3d.diagram_none": "Ninguno",
  "f3d.note":
    "Vista oblicua: x a la derecha, z arriba, y hacia quien mira (ejes globales, terna izquierda del curso). Terna local de cada barra: z a lo largo de la barra (hacia abajo o hacia la izquierda), x saliente al plano, y hacia la derecha (columnas) o hacia abajo (vigas). Los momentos se dibujan del lado traccionado.",
  "f3d.nodes.z": "z",
  "f3d.material.note":
    "E, G en {u}/m², A en m², Ix/Iy/J en m⁴. Ejes locales: z a lo largo de la barra, x saliente al plano, y en la sección; Ix es la inercia respecto de x (flexión en el plano y-z) e Iy respecto de y.",
  "f3d.error":
    "⚠ Modelo 3D inestable, singular o mal formado — revisá apoyos, barras y cargas. No se pueden calcular los diagramas.",
  "f3d.results.peaks": "Esfuerzos máximos",
  "f3d.members.profile": "Perfil",
  "f3d.members.profile_none": "— (pestaña material)",
  "f3d.face": "Cara",
  "f3d.face.auto": "Auto",
  "f3d.face.1": "Cara 1",
  "f3d.face.2": "Cara 2",
  "f3d.face.local": "(locales)",
  "f3d.face.disagree":
    "En la otra cara el momento mayor iría contra el eje fuerte, pero gana la de menor |σ|máx (N grande, o los máximos de {M}_x y {M}_y en secciones distintas).",
  "f3d.face.noconv": "La cara automática no se estabilizó en 3 iteraciones: se muestra la última solución.",
  "f3d.members.rotate_title":
    "El eje fuerte flexa la barra en el plano x-z en vez del plano y-z",
  "f3d.material.sigma_adm": "σ adm ({u}/cm²)",
  "f3d.results.stress": "Tensión normal",
  "f3d.results.profile": "Perfil",
  "f3d.results.sigma_max": "σ máx ({u}/cm²)",
  "f3d.results.ratio": "σ/σ adm",
  "f3d.results.no_profile":
    "Asigná un perfil IPN/IPB a una barra (pestaña barras) para verificar su tensión.",
  "f3d.results.stress_note":
    "σ = N/A + Mx·y/Ix + My·x/Iy en la esquina más exigida de la sección (Mx, My > 0 traccionan las fibras +y, +x). Supone {u} y m. Perfiles: tablas CIRSOC (IPN, IPB).",
  "f3d.view.stress_colors": "Colorear por σ/σ adm",
  "f3d.view.local_axes": "Ternas locales",
  "f3d.loads.from": "desde (m)",
  "f3d.loads.to": "hasta (m)",
  "f3d.cut.check": "Verificación en la esquina crítica",
  "f3d.cut.toggle": "Corte de sección",
  "f3d.cut.title": "Corte de sección",
  "f3d.cut.member": "Barra",
  "f3d.cut.aria_member": "barra del corte",
  "f3d.cut.aria_member_fs": "barra del corte (pantalla completa)",
  "f3d.cut.aria_pos": "posición del corte",
  "f3d.cut.aria_pos_fs": "posición del corte (pantalla completa)",
  "f3d.cut.peak": "Ir a σ máx",
  "f3d.cut.no_profile":
    "Asigná un perfil IPN/IPB a una barra (pestaña barras) para ver su corte de sección.",
  "f3d.cut.view_note":
    "Sección vista desde afuera de la cara del trozo que se conserva (z hacia el observador; los ejes están dibujados en la figura). Los diagramas en 'Z' son σ por N, Mx y My; los valores en las esquinas son su suma. No se dibujan los radios de acuerdo.",
  "f3d.cut.view": "Ejes del corte",
  "f3d.cut.view_auto": "Auto (según la cara)",
  "f3d.cut.view_yx": "y derecha, x arriba (como el #9)",
  "f3d.cut.view_xy": "x izquierda, y arriba (como el #11)",
  "f3d.cut.neutral": "eje neutro",
  "f3d.cut.reaction": "Reacción en",
  "f3d.cut.point_load": "Carga",
  "f3d.cut.joint_load": "Carga recibida en",
  "f3d.cut.local": "ejes de la sección (locales)",
  "f3d.cut.neutral_short": "E.N.",
  "f3d.cut.uniform": "σ uniforme",
  "f3d.cut.uniform_why": "Solo actúa N (sin flexión): no hay eje neutro.",
  "f3d.cut.uniform_zero": "σ = 0 en este corte",
  "f3d.cut.uniform_zero_why": "N, Mx y My son nulos acá, así que no hay tensión normal (el corte y la torsión, si los hay, no producen σ).",
  "f3d.cut.critical": "esquina más exigida",
  "f3d.cut.resultant": "Diagrama resultante (N + Mx + My)",
  "f3d.cut.smax": "σ máx",
  "f3d.cut.smin": "σ mín",
  "f3d.cut.tension": "fibras traccionadas",
  "f3d.cut.compression": "fibras comprimidas",
  "f3d.cut.prism_note":
    "La barra completa en 3D (z entra al plano, hacia arriba y a la derecha; z = 0 es el extremo de adelante). Las caras laterales se pintan con σ en cada z, así se ve cómo varía a lo largo de la barra; la placa que se mueve con el slider es el corte. Azul: carga distribuida; rojo: carga puntual en el extremo libre de la barra o, en un nudo del extremo z = 0, lo que el resto de la estructura le transmite a la barra; violeta: reacción del vínculo — solo las del tramo entre el extremo z = 0 y el corte, que es el que equilibran los esfuerzos internos (la carga aplicada que se reparte con otras barras en un nudo no se lista en sí) — en los ejes propios de la sección (la parte axial se dibuja según z). Más oscuro = mayor |σ| (escalado por el mayor de la barra); el aro marca la esquina más exigida del corte.",
  "f3d.cut.forces": "Esfuerzos en el corte",
  "f3d.cut.corner": "Esquina",
  "learn.link": "Método de las Tangentes: trazar diagramas N, Q, M a mano",
  "learn.title": "Método de las Tangentes (Teoremas de Mohr)",
  "learn.step": "Paso",
  "learn.of": "de",
  "learn.prev": "← Anterior",
  "learn.next": "Siguiente →",
  "learn.preset.two_bay": "Pórtico 2 Vanos",
  "learn.preset.l_frame_hinge": "Pórtico en L (rótula)",
  "learn.preset.l_frame_overhang": "Pórtico en L (voladizo)",
  "learn.preset.frame_truss": "Pórtico + Reticulado",
  "learn.step.0.title": "El modelo estructural",
  "learn.step.0.desc":
    "Identificamos los nodos, barras, vínculos y cargas del sistema. Cada nodo tiene coordenadas y condiciones de borde; cada barra conecta dos nodos y transmite esfuerzos internos N, Q y M.",
  "learn.step.1.title": "Reacciones de apoyo",
  "learn.step.1.desc":
    "Aplicando equilibrio global (ΣFx = 0, ΣFy = 0, ΣM = 0) calculamos las reacciones en los apoyos. Para estructuras hiperestáticas se usa el método de las rigideces — el simulador lo resuelve automáticamente.",
  "learn.step.2.title": "Diagrama de Cortante (Q)",
  "learn.step.2.desc":
    "El diagrama de cortante se obtiene integrando las cargas transversales a lo largo de cada barra: dQ/dx = −q. En una carga puntual hay un salto brusco igual a la magnitud de esa fuerza.",
  "learn.step.3.title": "Diagrama de Momentos (M)",
  "learn.step.3.desc":
    "El diagrama de momentos se obtiene integrando el cortante: dM/dx = Q. Donde Q = 0, M tiene un extremo local. En rótulas (liberación de momento), M es siempre cero.",
  "learn.step.tangent.title": "El truco del 1m — dirección de las tangentes",
  "learn.step.tangent.desc":
    "Para trazar la tangente a la curva M en el extremo de una carga distribuida SIN INTEGRAR: avanzás 1m sobre el eje de la barra y marcás el valor de Q en la escala del diagrama de momentos — ese punto define la dirección de la tangente. Las unidades cierran: Q [kN] × 1 [m] = [kN·m], directo en la escala del diagrama M. Hacés esto desde ambos extremos A y B para obtener dos tangentes.",
  "learn.step.polo.title": "El polo y las mediatrices",
  "learn.step.polo.desc":
    "Las dos tangentes (desde A y desde B) se cruzan en el POLO P — el punto de control de la parábola. Para encontrar puntos intermedios: marcás el punto medio de A→P y el punto medio de P→B; el punto medio de esos dos segmentos está SOBRE LA PARÁBOLA. Repetís para cada subintervalo hasta tener la precisión deseada. El diagrama M que ves es exactamente la parábola construida de esta forma.",
  "learn.step.4.title": "Teorema I — Cambio de pendiente",
  "learn.step.4.desc":
    "El cambio de pendiente de la curva elástica entre dos puntos A y B es igual al área del diagrama M/EI entre esos puntos. Las zonas con M grande contribuyen más al cambio de giro.",
  "learn.step.5.title": "Teorema II — Vista completa",
  "learn.step.5.desc":
    "La desviación tangencial del punto B respecto a la tangente trazada en A es igual al momento estático del área M/EI respecto a B. Con ambos teoremas podemos hallar giros y flechas en cualquier punto de la estructura.",

  "quiz.link": "Quiz",
  "prof.link": "Perfiles de acero",
  "cas.link": "Programas para la Casio",
  "ecc.link": "Flexión compuesta: carga excéntrica",
  "cut.link": "Corte de Sección",
  "cut.kicker": "Flexión compuesta oblicua · corte de sección",
  "cut.title": "Dónde están las fibras comprimidas",
  "cut.lead": "El diagrama del corte se arma con tres cosas: el signo de σ en cada esquina, el eje neutro (E.N.) y el lado del E.N. donde σ es negativa. Esta página explica la idea y recorre los pasos en el orden en que se hacen en el papel, incluida la cara del perfil que conviene usar, con la base de una columna empotrada como ejemplo resuelto.",
  "cut.s1.kicker": "Paso 1",
  "cut.s1.title": "Elegir el corte y el tramo a estudiar",
  "cut.s1.p1": "Al cortar una barra quedan dos tramos y se puede estudiar cualquiera. Tomá el que tiene menos cargas y ningún apoyo, normalmente el del extremo libre, así no necesitás las reacciones. Si los dos son igual de simples, tomá el tramo entre z = 0 y el corte.",
  "cut.s1.b1": "El tramo entre z = 0 y el corte: N, Qx, Qy, T, Mx y My son las fuerzas de su cara +z y equilibran todas las cargas y reacciones de ese tramo.",
  "cut.s1.b2": "El tramo desde el corte hasta el otro extremo: N, Mx y My dan igual, porque se definen por lo que le hacen a las fibras (tracción, tracción en +y, tracción en +x). Solo los cortantes y el torsor se leen en la cara que elegiste, y no entran en σ.",
  "cut.s1.p2": "Con cualquiera de los dos tramos el resultado tiene que ser el mismo, así que resolver los dos es una buena comprobación del cuerpo libre.",
  "cut.fig1.a": "Tramo A: z de 0 al corte. El cuerpo libre que estudiamos.",
  "cut.fig1.b": "Tramo B: del corte al otro extremo.",
  "cut.fig1.cut": "corte en z",
  "cut.fig1.load": "cargas sobre el tramo A",
  "cut.fig1.face": "N, Q, M actúan en la cara +z",
  "cut.fig1.support": "apoyo",
  "cut.fig1.aria": "Una columna cortada en dos tramos: el A arriba del corte y el B abajo, con z creciendo hacia abajo desde el tope",
  "cut.s2.kicker": "Paso 2",
  "cut.s2.title": "Sacar N, Mx y My en el corte, en la terna local",
  "cut.s2.tri.p": "El corte usa la terna local de la barra, no los ejes globales. Pasá cada carga y cada momento a esa terna antes de sumarlos. Es la terna del curso: levógira, e independiente del orden en que se definieron los nodos de la barra.",
  "cut.s2.tri.z": "z a lo largo de la barra: hacia abajo en una columna y hacia la izquierda en una barra horizontal. z = 0 es el extremo desde el que crece z: el tope de una columna, el extremo derecho de una barra horizontal.",
  "cut.s2.tri.x": "x saliente del plano: para un pórtico en el plano x–z es −Y de los ejes globales. El Y global se dibuja hacia el observador, así que x apunta alejándose del observador.",
  "cut.s2.tri.y": "y en el plano del pórtico: hacia la derecha en una columna y hacia abajo en una viga.",
  "cut.s2.tri.note": "Dibujá la sección vista desde afuera de la cara del tramo que conservás, así z viene hacia vos, y dibujá la I siempre parada, como en la tabla. Los ejes dependen de la cara del perfil (paso 3): con la cara 1, x va hacia la izquierda e y hacia arriba; con la cara 2, y va hacia la derecha y x hacia arriba. En la columna del ejemplo de abajo, z va hacia abajo, x = −Y e y = +X, así que una fuerza de 300 kg hacia +Y es una fuerza según −x del corte.",
  "cut.s2.p1": "Dibujá el cuerpo libre del tramo elegido, con las cargas y reacciones que actúan sobre él. Después:",
  "cut.s2.n": "N: sumá las cargas a lo largo del eje de la barra. Si empujan el tramo hacia el corte, N es negativa (compresión). Si lo tiran hacia afuera, N es positiva (tracción).",
  "cut.s2.m": "Mx y My: imaginá el tramo empotrado en el corte. Cada carga trata de doblarlo, y las fibras del lado hacia donde empuja la carga se comprimen mientras las opuestas se traccionan. El momento es la carga por su brazo hasta el baricentro del corte. Mx es positivo cuando tracciona +y y My cuando tracciona +x.",
  "cut.s2.example": "Ejemplo: una columna de 3 m empotrada en la base, con una viga de 3 m arriba (1 m a la izquierda y 2 m a la derecha de la columna), q = 200 kg/m en toda la viga y P = 300 kg en el nudo hacia +Y. Cortá en la base y tomá el tramo de arriba. N: la viga pesa 200·3 = 600 kg y empuja hacia el corte, así que N = −600 kg. Mx: el brazo derecho pesa 200·2 = 400 kg a 1 m y el izquierdo 200·1 = 200 kg a 0,5 m, así que el momento neto es 400 − 100 = 300 kg·m, que comprime las fibras +y: Mx = −300 kg·m. My: P empuja hacia −x con 3 m de brazo, así que My = 300·3 = 900 kg·m, que comprime −x y tracciona +x: My es positivo.",
  "cut.s2.units": "Unidades: el solver da los momentos en kg·m. Multiplicalos por 100 para pasarlos a kg·cm, porque A, Ix e Iy de la tabla están en cm.",
  "cut.f.kicker": "Paso 3",
  "cut.f.title": "Elegir la cara 1 o la cara 2 del perfil",
  "cut.f.p1": "El perfil se puede poner de dos maneras. Cara 1: el eje X contra el eje fuerte del perfil, así Ix es el momento de inercia grande de la tabla y la altura corre a lo largo de Y. Cara 2: el perfil girado, así el eje X cae sobre el eje débil: se intercambian Ix e Iy, y también los semilados.",
  "cut.f.b1": "Mx flexa alrededor del eje X, así que lo resiste Ix, y My lo resiste Iy. La cara 1 le da la inercia grande a Mx y la cara 2 se la da a My.",
  "cut.f.b2": "Regla práctica: poné el momento mayor contra el eje fuerte. Cara 1 si |Mx| es el mayor, cara 2 si lo es |My|.",
  "cut.f.b3": "La regla no es una demostración: N y la forma de la sección también cuentan. Calculá |σ|_máx en las dos caras y quedate con la menor. El simulador de abajo lo hace por vos.",
  "cut.f.p2": "Ejemplo, base de la columna: My = 900 kg·m es el momento mayor. La cara 1 le pone el Iy débil = 318 cm⁴ y da |σ|_máx = 1 924 kg/cm², que no verifica σ_adm = 1 400. La cara 2 le pone el Iy fuerte = 864 cm⁴ y da 1 209 kg/cm², que verifica. Por eso el ejercicio usa el perfil girado.",
  "cut.fig3.f1": "Cara 1: X contra el eje fuerte",
  "cut.fig3.f2": "Cara 2: perfil girado",
  "cut.fig3.strong": "fuerte",
  "cut.fig3.weak": "débil",
  "cut.fig3.cap": "El mismo IPB 120, dibujado siempre parado como en la tabla y visto desde afuera de la cara que conservás (z hacia vos). Lo que cambia con la cara es dónde van los ejes: cara 1, X hacia la izquierda e Y hacia arriba; cara 2, Y hacia la derecha y X hacia arriba. Mx flexa alrededor del eje X y lo resiste Ix; My lo resiste Iy. Girar el perfil intercambia cuál de los dos es el fuerte.",
  "cut.fig3.aria": "Dos dibujos de la sección en I parada con los ejes X e Y: la cara 1 con X hacia la izquierda e Y hacia arriba, la cara 2 con el perfil girado, Y hacia la derecha y X hacia arriba",
  "cut.g.kicker": "Paso 4",
  "cut.g.title": "Saber qué fibras comprime cada efecto",
  "cut.g.p1": "Antes de sumar nada, decidí dónde comprime cada efecto por separado. Una fibra está comprimida cuando su σ es negativa, y cada efecto da un signo que depende solo de dónde está la fibra:",
  "cut.g.n": "N: el mismo signo en toda la sección. N < 0 comprime todas las fibras y N > 0 las tracciona todas.",
  "cut.g.mx": "Mx: el signo depende de y. Mx > 0 tracciona las fibras +y y comprime las −y; Mx < 0 hace lo contrario. La recta y = 0 las separa.",
  "cut.g.my": "My: el signo depende de x. My > 0 tracciona las fibras +x y comprime las −x; My < 0 hace lo contrario. La recta x = 0 las separa.",
  "cut.g.p2": "Dibujá cada efecto como una media sección, como las tres figuras chicas del paso siguiente. Después tomá cada esquina y sumá los tres signos: donde los tres comprimen, esa esquina es la más comprimida, y donde los tres traccionan es la más traccionada. Cuando no coinciden, decide el valor mayor, y los pasos siguientes te dan los números. En la columna del ejemplo N < 0, Mx < 0 y My > 0, así que la fibra (−x, +y) está comprimida por los tres.",
  "cut.face.label": "Cara del perfil",
  "cut.face.1": "Cara 1 (X contra el eje fuerte)",
  "cut.face.2": "Cara 2 (perfil girado)",
  "cut.face.1.short": "cara 1",
  "cut.face.2.short": "cara 2",
  "cut.face.compare": "|σ|_máx:",
  "cut.face.tie": "igual",
  "cut.s3.kicker": "Paso 5",
  "cut.s3.title": "Sumar los tres efectos, esquina por esquina",
  "cut.s3.p1": "Ahora dale a cada esquina su número: sumá los tres efectos. El signo de la suma dice si la esquina está comprimida (roja) o traccionada (verde). Cambiá los valores y la cara y mirá las tres figuras chicas y la grande; en papel, hacé lo mismo con un croquis chico por cada efecto.",
  "cut.s3.p2": "La sección es doblemente simétrica, así que el máximo de |σ| está siempre en una de las cuatro esquinas de su rectángulo envolvente. La esquina crítica es la de mayor valor absoluto, y su signo dice si es de tracción o de compresión.",
  "cut.s4.kicker": "Paso 6",
  "cut.s4.title": "Sacar el eje neutro",
  "cut.s4.p1": "El E.N. es la recta donde σ = 0. Es una recta, así que alcanzan dos puntos. Igualá σ = 0 una vez con y = 0 y otra con x = 0:",
  "cut.s4.p2": "Unís los dos puntos y prolongás la recta hasta el borde de la sección. Con los números de la base de la columna:",
  "cut.s4.b1": "Si My = 0 o Mx = 0 el E.N. es paralelo al eje X o al eje Y, y uno de los dos puntos no existe.",
  "cut.s4.b2": "Si N = 0 el E.N. pasa por el baricentro y los dos puntos son el origen. Usá la pendiente: y = −(My/Iy)/(Mx/Ix)·x.",
  "cut.s4.b3": "El E.N. no es el eje del momento. Con flexión oblicua, o con N ≠ 0, queda inclinado y corrido respecto del baricentro. Cuanto mayor es N frente a los momentos, más se aleja.",
  "cut.en.example": "Eje neutro, base de la columna del ejemplo",
  "cut.s5.kicker": "Paso 7",
  "cut.s5.title": "Marcar la zona comprimida",
  "cut.s5.p1": "El E.N. divide la sección en dos zonas, una traccionada y otra comprimida. Hay dos formas de saber cuál es cuál, y tienen que coincidir con los signos del paso 4:",
  "cut.s5.b1": "El baricentro. En el origen σ = N/A. Si N es negativa, el lado del E.N. que contiene el baricentro está comprimido. Si es positiva, está traccionado.",
  "cut.s5.b2": "Una esquina. Evaluá σ en una esquina: si da negativa, está en la zona comprimida. La fibra más comprimida es la esquina más lejana al E.N. de ese lado, porque σ crece en proporción a la distancia al E.N.",
  "cut.s5.b4": "En el dibujo del examen: rayá la zona comprimida, marcá con un círculo la esquina con la σ más negativa y escribí su valor.",
  "cut.s5.p2": "En la base de la columna del ejemplo la esquina más comprimida es (−6; +6): las fibras −x las comprime My, las +y las comprime Mx, y N suma un poco. Eso es σ = −1 208,7 kg/cm², la mayor en valor absoluto, así que gobierna la verificación contra 1 400 kg/cm².",
  "cut.s8.kicker": "Paso 8",
  "cut.s8.title": "Dibujar el corte resultante",
  "cut.s8.p1": "Ya tenés el E.N. y σ en las cuatro esquinas. El corte resultante muestra σ en el plano de la sección, inclinado junto con el E.N. Se arma en cinco movimientos:",
  "cut.s8.1": "Dibujá la sección y el E.N. atravesándola.",
  "cut.s8.2": "Ubicá las dos fibras extremas: las esquinas con la mayor y la menor σ. Son las esquinas más lejanas al E.N., una de cada lado.",
  "cut.s8.3": "Por cada una trazá una paralela al E.N. σ vale lo mismo a lo largo de cada paralela, porque solo cambia en la dirección perpendicular al E.N.",
  "cut.s8.4": "Trazá la línea base perpendicular al E.N., alejada de la sección, de modo que corte las dos paralelas y el E.N. Sus tres cruces son σ_máx, σ_mín y σ = 0.",
  "cut.s8.5": "Sobre cada paralela llevá la ordenada desde la línea base, proporcional a σ: tomá el mayor de |σ_máx| y |σ_mín| con una longitud cómoda y escalá el otro. Las ordenadas positivas apuntan alejándose de la sección y las negativas se pliegan hacia ella. Unís las puntas con el punto donde el E.N. cruza la línea base: queda un triángulo traccionado y otro comprimido, cada uno con su signo encerrado.",
  "cut.s8.p2": "Escribí σ_máx y σ_mín en los extremos de la línea base. Si σ tiene el mismo signo en toda la sección el E.N. cae afuera y queda un trapecio en vez de dos triángulos; si σ es igual en todos lados (solo N) no hay E.N. ni diagrama: escribí ‘σ uniforme’.",
  "cut.res.smax": "σ_máx",
  "cut.res.smin": "σ_mín",
  "cut.res.baseline": "base ⟂ E.N.",
  "cut.res.cap": "Las dos rectas por las esquinas extremas son paralelas al E.N.; la línea base es perpendicular a él y las ordenadas van sobre las paralelas. El diagrama sigue los valores y la cara del paso 5: cambialos ahí.",
  "cut.res.zero": "σ = 0 en todo el corte: no hay E.N. ni diagrama que dibujar.",
  "cut.res.uniform": "σ es uniforme (solo N): no hay E.N. ni diagrama. Escribí ‘σ uniforme’.",
  "cut.res.aria": "Corte resultante: la sección, el eje neutro, dos paralelas por las esquinas extremas y una línea base perpendicular con un triángulo de tracción y otro de compresión",
  "cut.s6.kicker": "Procedimiento completo",
  "cut.s6.title": "Armar el corte completo",
  "cut.full.1": "Elegí la barra, la posición z del corte y el tramo a estudiar (paso 1).",
  "cut.full.2": "Dibujá el cuerpo libre de ese tramo, pasá sus cargas a la terna local de la barra y sacá N, Mx y My (paso 2). Pasá los momentos a kg·cm.",
  "cut.full.3": "Elegí la cara 1 o la cara 2 del perfil: calculá |σ|_máx en las dos y quedate con la menor, que pone el momento mayor contra el eje fuerte (paso 3).",
  "cut.full.4": "Anotá los datos de la sección en esa cara: perfil, A, Ix, Iy y los semilados x_max e y_max. La cara 2 intercambia Ix con Iy y los dos semilados.",
  "cut.full.5": "Decidí qué fibras comprime cada efecto con los signos de N, Mx y My (paso 4).",
  "cut.full.6": "Calculá σ de cada efecto en las cuatro esquinas: N/A, Mx·y/Ix y My·x/Iy (paso 5).",
  "cut.full.7": "Sumalos en cada esquina, escribí las cuatro σ y marcá el + o − encerrado de cada una. La mayor |σ| es la esquina crítica.",
  "cut.full.8": "Sacá los dos puntos del E.N. (paso 6), trazá la recta por la sección y rotulala E.N.",
  "cut.full.9": "Rayá la zona comprimida y la traccionada (paso 7). Verificá con el baricentro: σ = N/A dice qué lado lo contiene.",
  "cut.full.10": "Dibujá el corte resultante: paralelas al E.N. por las fibras extremas, línea base perpendicular al E.N., ordenadas sobre las paralelas, σ_máx y σ_mín en los extremos (paso 8).",
  "cut.full.11": "Compará |σ|_máx con σ_adm y escribí la relación y el veredicto.",
  "cut.s6.note": "Esta verificación cubre solo la tensión normal. Las tensiones por corte y torsión no están incluidas.",
  "cut.err.title": "Dónde se suele errar",
  "cut.err.1": "Asociar Mx con x y My con y. Es al revés: Mx multiplica a y y My multiplica a x.",
  "cut.err.2": "Usar Ix e Iy de la cara equivocada: la cara 1 tiene el eje fuerte en X y la cara 2 (perfil girado) intercambia Ix con Iy.",
  "cut.err.3": "Olvidar el factor 100 al pasar de kg·m a kg·cm. σ da cien veces más chica y el E.N. cae lejos fuera de la sección.",
  "cut.err.4": "Decidir el lado comprimido solo por el momento. Lo que cuenta es la suma de los signos de N, Mx y My en esa fibra.",
  "cut.err.5": "Usar los ejes globales en vez de la terna local de la barra. Una carga hacia +Y va según −x en la columna del ejemplo, así que traccionan las fibras +x.",
  "cut.sim.aria": "Sección con zonas de tracción y compresión y el eje neutro",
  "cut.sim.section": "IPB 120 · semilados 6 cm",
  "cut.case.p2": "Columna del ejemplo",
  "cut.case.n": "Solo N",
  "cut.case.mx": "Solo Mx",
  "cut.case.my": "Solo My",
  "cut.case.oblique": "Flexión oblicua, N = 0",
  "cut.leg.tension": "σ > 0, tracción",
  "cut.leg.compression": "σ < 0, compresión",
  "cut.leg.en": "eje neutro (σ = 0)",
  "cut.leg.critical": "esquina crítica",
  "cut.en.short": "E.N.",
  "cut.read.critical": "Esquina crítica",
  "cut.read.in_comp": "compresión",
  "cut.read.in_tens": "tracción",
  "cut.read.max_tens": "Mayor tracción",
  "cut.read.max_comp": "Mayor compresión",
  "cut.read.centroid_on": "El baricentro está sobre el E.N.",
  "cut.read.centroid_comp": "El baricentro cae del lado comprimido (N/A < 0).",
  "cut.read.centroid_tens": "El baricentro cae del lado traccionado (N/A > 0).",
  "cut.read.zero": "σ = 0 en todo el corte: no hay E.N.",
  "cut.read.uniform_comp": "σ es uniforme y negativa: toda la sección está comprimida y no hay E.N.",
  "cut.read.uniform_tens": "σ es uniforme y positiva: toda la sección está traccionada y no hay E.N.",
  "cut.eff.n": "σ por N",
  "cut.eff.mx": "σ por Mx",
  "cut.eff.my": "σ por My",
  "cut.eff.none": "Cero: no aporta.",
  "cut.eff.n.comp": "Toda la sección comprimida.",
  "cut.eff.n.tens": "Toda la sección traccionada.",
  "cut.eff.mx.top": "Comprime el lado y > 0.",
  "cut.eff.mx.bottom": "Comprime el lado y < 0.",
  "cut.eff.my.right": "Comprime el lado x > 0.",
  "cut.eff.my.left": "Comprime el lado x < 0.",
  "cut.tbl.corner": "Esquina (x; y) cm",
  "ecc.title": "Carga axial excéntrica en un perfil (flexión compuesta oblicua)",
  "ecc.intro":
    "Una carga P_z a lo largo del eje de la barra, aplicada a e_x (perpendicular al alma) y e_y (paralela al alma) del baricentro, equivale a N = P_z más los momentos M_x = P_z·e_y y M_y = P_z·e_x. σ = N/A + M_x·y/I_x + M_y·x/I_y.",
  "ecc.inputs": "Datos",
  "ecc.intro_rot":
    "Una carga P_z a lo largo del eje de la barra, aplicada a e_x (paralela al alma, horizontal) y e_y (perpendicular al alma, vertical) del baricentro, equivale a N = P_z más los momentos M_x = P_z·e_y y M_y = P_z·e_x. σ = N/A + M_x·y/I_x + M_y·x/I_y.",
  "ecc.rotated": "Girado (alma horizontal)",
  "ecc.p": "P_z (kN, + tracción)",
  "ecc.ex": "e_x (cm), ⟂ alma",
  "ecc.ey": "e_y (cm), ∥ alma",
  "ecc.ex_rot": "e_x (cm), ∥ alma",
  "ecc.ey_rot": "e_y (cm), ⟂ alma",
  "ecc.sigma_adm": "σ adm (kN/cm²)",
  "ecc.reduction": "Reducción al baricentro",
  "ecc.corners": "Tensiones en las esquinas (kN/cm²)",
  "ecc.corner": "Esquina",
  "ecc.pmax": "Carga máxima",
  "ecc.check": "Verificación con el P_z dado",
  "ecc.neutral": "eje neutro",
  "ecc.tension": "tracción",
  "ecc.compression": "compresión",
  "ecc.section_note":
    "Sección vista desde el extremo libre: ⊙ la tracción apunta hacia quien mira, ⊗ la compresión se aleja.",
  "ecc.outside":
    "El punto de aplicación queda fuera de la sección (más allá de la mitad de su extensión en x o en y): la carga se aplica mediante una ménsula o placa rígida. Solo importan los momentos P·e.",
  "prof.profile": "Perfil",
  "prof.title": "Perfiles de acero (IPN / IPB)",
  "prof.search": "Buscar: 200, ipb 300, ipn…",
  "prof.all": "Todos",
  "prof.min_label": "Mínimo requerido",
  "prof.count": "perfiles",
  "prof.none": "Ningún perfil cumple.",
  "prof.hint":
    "Tocá una fila para ver la sección y copiar valores. Tocá el encabezado de una columna para ordenar. Usá los mínimos para encontrar el perfil más liviano que cumpla Ix, Sx o A.",
  "prof.copied": "Copiado",
  "prof.copy": "Click para copiar",
  "prof.grp.geometry": "Geometría",
  "prof.grp.section": "Sección y torsión",
  "prof.grp.x": "Eje fuerte X-X",
  "prof.grp.y": "Eje débil Y-Y",
  "prof.lightest": "Menor área primero",
  "prof.detail": "Perfil seleccionado",
  "prof.leg.title": "Leyenda",
  "prof.leg.A": "= Área bruta de la sección transversal.",
  "prof.leg.w": "= Peso por metro de longitud (A · 7850 kg/m³).",
  "prof.leg.I":
    "= Momento de inercia de la sección respecto de los ejes principales.",
  "prof.leg.r": "= Radio de giro",
  "prof.leg.S": "= Módulo resistente elástico de la sección.",
  "prof.leg.Q": "= Momento estático de media sección.",
  "prof.leg.Z": "= Módulo plástico de la sección.",
  "prof.leg.J": "= Módulo de torsión.",
  "prof.leg.d": "altura total",
  "prof.leg.bf": "ancho del ala",
  "prof.leg.tf": "espesor del ala",
  "prof.leg.tw": "espesor del alma",
  "prof.leg.hw": "altura libre del alma",
  "prof.leg.r1": "radio de acuerdo",
  "prof.leg.r2": "radio de la punta del ala",
  "prof.leg.strong": "eje fuerte",
  "prof.leg.weak": "eje débil",
  "prof.tab.rolled": "Perfiles laminados",
  "prof.tab.chs": "Tubos circulares",
  "prof.tab.shs": "Tubos cuadrados",
  "prof.tab.rhs": "Tubos rectangulares",
  "prof.tab.shapes": "Figuras básicas",
  "prof.shapes.note": "Área, baricentro y momentos de inercia de las figuras básicas (la tabla de la cátedra). Ejes X, Y por O como en el dibujo; X_g, Y_g por el baricentro G. Longitudes en cualquier unidad: los resultados salen en esa unidad (², ⁴).",
  "prof.shapes.pick": "Figura",
  "prof.shapes.dims": "Dimensiones",
  "prof.shapes.alpha_hint": "α es el semiángulo, en grados (0–180).",
  "prof.shapes.invalid": "Revisá las dimensiones (todas positivas; corona: r < R; sector: α hasta 180°).",
  "prof.shapes.g_cg": "Baricentro y área",
  "prof.shapes.g_o": "Respecto de los ejes X, Y por O",
  "prof.shapes.g_g": "Respecto de los ejes baricéntricos X_g, Y_g",
  "prof.shapes.formula": "Fórmula",
  "prof.shapes.value": "Valor",
  "prof.shape.square": "Cuadrado",
  "prof.shape.rectangle": "Rectángulo",
  "prof.shape.right_triangle": "Triángulo rectángulo",
  "prof.shape.isosceles_triangle": "Triángulo isósceles",
  "prof.shape.rhombus": "Rombo",
  "prof.shape.trapezoid": "Trapecio",
  "prof.shape.hexagon": "Hexágono regular",
  "prof.shape.circle": "Círculo",
  "prof.shape.semicircle": "Semicírculo",
  "prof.shape.quarter_circle": "Cuarto de círculo",
  "prof.shape.sector": "Sector circular",
  "prof.shape.ring": "Corona circular",
  "prof.tube.H": "alto exterior",
  "prof.tube.search": "Buscar: 168 6.35, 100…",
  "prof.tube.title": "Tubos de acero (IRAM-IAS U 500-218 / 2592)",
  "prof.tube.D": "diámetro exterior",
  "prof.tube.B": "ancho exterior",
  "prof.tube.t": "espesor de pared",
  "prof.tube.R": "radio de esquina exterior = 2,00 t",
  "prof.tube.g": "peso por metro lineal",
  "prof.tube.A": "= Sección bruta.",
  "prof.tube.I": "= Momento de inercia.",
  "prof.tube.S": "= Módulo elástico resistente.",
  "prof.tube.r": "= Radio de giro",
  "prof.tube.Z": "= Módulo plástico.",
  "prof.tube.J": "= Módulo de torsión.",
  "prof.tube.C":
    "= Constante torsional (2·A·t, A encerrada por la línea media).",
  "prof.tube.units":
    "Unidades: mm en dimensiones · cm² · kg/m · cm⁴ · cm³ · cm. Los circulares se calculan desde D y t; los cuadrados y rectangulares están transcriptos de la tabla (rectangulares: Ix, Sx, rx, Zx respecto de X-X, alto H).",
  "prof.units":
    "Unidades: mm en dimensiones · cm² · cm³ · cm · cm⁴. X-X es el eje fuerte.",
  "quiz.title": "Examen V/F — Estática",
  "quiz.check": "Corregir",
  "quiz.reset": "Reiniciar",
  "quiz.score": "Puntaje",
  "quiz.correct": "Correcta",
  "quiz.incorrect": "Incorrecta",
  "quiz.unanswered": "Sin responder",
  "quiz.correctAnswer": "Respuesta correcta:",
  "quiz.true": "Verdadero",
  "quiz.false": "Falso",
  "quiz.more.title": "Más exámenes teóricos",
  "quiz.more.claude": "Práctica 1.º parcial — Estática",
  "quiz.more.parcial": "Estabilidad — 1.º parcial (7/7/2026)",
  "parcial.title": "Parcial V/F — Estabilidad",

  "claudeQuiz.link": "Teoría de Estabilidad",
  "claudeQuiz.title": "Estabilidad — Examen teórico (V/F y opción múltiple)",
  "claudeQuiz.intro":
    "49 preguntas de verdadero/falso y opción múltiple sobre sistemas de fuerzas, vínculos y GDL, cadenas cinemáticas y reticulados — con corrección inmediata y explicaciones.",
  "claudeQuiz.topic.axil": "Axil",
  "claudeQuiz.topic.flexion": "Flexión",
  "claudeQuiz.topic.corte": "Corte",
  "claudeQuiz.topic.tension": "Estado de tensión",
  "claudeQuiz.topic.materiales": "Materiales",
  "claudeQuiz.topic.superficies": "Superficies planas",
  "claudeQuiz.topic.flecha": "Flecha",
  "claudeQuiz.topic.pandeo": "Pandeo",
  "quiz.more.materials": "Práctica 2.º parcial — Resistencia de Materiales",
  "mq.title": "Resistencia de materiales — múltiple choice (39 preguntas)",
  "mq.intro":
    "39 preguntas de opción múltiple sobre las guías: axil, flexión, corte, estado de tensión, propiedades de los materiales, superficies planas, flecha y pandeo, con corrección inmediata y respuestas justificadas.",
  "quiz.more.pt": "Estabilidad — 2.º parcial (24/11/2026)",
  "pt.title": "2.º parcial (24/11/2026) — múltiple choice (25 preguntas)",
  "pt.intro":
    "Las 25 preguntas del formulario teórico de la materia, tal como están escritas, con corrección inmediata y respuestas justificadas. La clave es nuestra (el formulario no tiene): contrastala con tus apuntes.",
  "pt.marked": "respondidas",
  "pt.correct": "correctas",
  "pt.reset": "Reiniciar",
  "quiz.more.sim": "Simulacro 2.º parcial — múltiple choice",
  "sim.title": "Simulacro 2.º parcial — múltiple choice (25 preguntas)",
  "sim.intro":
    "25 preguntas nuevas armadas como el form del profe (mismo orden de temas, 4 opciones, solo teoría: definiciones, fórmulas y conceptos), con corrección inmediata y respuestas justificadas. Las escribimos nosotros a partir de las guías: es una práctica, no el examen real.",
  "claudeQuiz.filter.all": "Todos",
  "claudeQuiz.filter.unanswered": "Solo sin responder",
  "claudeQuiz.empty": "Ningún resultado coincide con este filtro.",
  "claudeQuiz.topic.fuerzas": "Sistemas de fuerzas",
  "claudeQuiz.topic.vinculos": "Vínculos y GDL",
  "claudeQuiz.topic.cadenas": "Cadenas cinemáticas",
  "claudeQuiz.topic.reticulados": "Reticulados",
  "claudeQuiz.type.vf": "Verdadero / Falso",
  "claudeQuiz.type.mc": "Opción múltiple",
  "claudeQuiz.answered": "respondidas",
  "claudeQuiz.correct": "correctas",
  "claudeQuiz.verdict.ok": "Correcto",
  "claudeQuiz.verdict.no": "Incorrecto",
  "claudeQuiz.shuffle": "Mezclar",
  "claudeQuiz.reset": "Reiniciar",
  "claudeQuiz.result.great": "Muy sólido. Estás listo para la parte teórica.",
  "claudeQuiz.result.ok":
    "Bien encaminado. Repasá las que fallaste y reintentá.",
  "claudeQuiz.result.low": "Repasá los temas flojos y reintentá.",

  // ── Esfuerzos característicos (N/Q/M) ──
  "esf.link": "Esfuerzos característicos",
  "esf.title": "Esfuerzos característicos",
  "esf.lead":
    "Los tres esfuerzos internos —normal, corte y momento flector— que aparecen al seccionar una pieza en equilibrio, sus signos y cómo trazar sus diagramas.",

  "esf.s1.kicker": "01 — Definición",
  "esf.s1.title": "¿Qué son los esfuerzos internos?",
  "esf.s1.p1":
    "Son los tres tipos de acciones o esfuerzos que se producen en el interior de una viga o pieza, también llamados reacciones internas. Si tomamos una pieza en equilibrio bajo la acción de un sistema cualquiera de fuerzas —activas y reactivas— y la seccionamos en un punto cualquiera, el equilibrio se pierde.",
  "esf.s1.p2":
    "El equilibrio se restablece si sobre la cara de la sección actúa la resultante de las fuerzas que provienen de la porción que fue retirada. Al descomponer esa resultante se obtienen los tres esfuerzos característicos.",

  "esf.s2.kicker": "02 — Terna local",
  "esf.s2.title": "El sistema de ejes de la barra",
  "esf.s2.p1":
    "Cada barra tiene su propia terna local, definida desde el nudo inicial i hacia el nudo final j:",
  "esf.s2.x": "eje de la barra, de i a j — dirección del esfuerzo normal.",
  "esf.s2.y":
    "perpendicular al eje, girado 90° antihorario respecto de x′ — dirección del corte.",
  "esf.s2.z":
    "saliente del plano; el sentido positivo del momento se mide alrededor de este eje (horario positivo).",
  "esf.s2.p2":
    "Los signos de N, Q y M se definen respecto de esta terna; por eso el mismo esfuerzo puede leerse con distinto signo según cómo se oriente la barra.",

  "esf.s3.kicker": "03 — Los tres esfuerzos",
  "esf.s3.title": "Normal, corte y momento flector",
  "esf.s3.intro":
    "Cada esfuerzo es la proyección (o, para el momento, el momento estático) de la resultante de todas las fuerzas exteriores —activas y reactivas— que actúan a la izquierda de la sección, tomadas con su signo; o bien las que actúan a la derecha, tomadas con signo cambiado.",
  "esf.s3.n.name": "Esfuerzo normal — N (𝔑)",
  "esf.s3.n.def":
    "Proyección sobre el eje de la barra de la resultante de las fuerzas exteriores que actúan a un lado de la sección.",
  "esf.s3.n.sign":
    "Negativo si tiende a acortar o comprimir la pieza; positivo en caso de tracción.",
  "esf.s3.q.name": "Esfuerzo de corte — Q (Ω)",
  "esf.s3.q.def":
    "Proyección sobre la sección de la resultante de las fuerzas exteriores perpendiculares al eje que actúan a un lado de la sección.",
  "esf.s3.q.sign":
    "Negativo si el sentido de la fuerza coincide con el sentido positivo del eje y′; positivo en caso contrario.",
  "esf.s3.m.name": "Momento flector — M (𝔐)",
  "esf.s3.m.def":
    "Momento estático, respecto del baricentro de la sección, de la resultante de las fuerzas exteriores que actúan a un lado de la sección.",
  "esf.s3.m.sign":
    "Negativo si el sentido de giro es opuesto al de las agujas del reloj; positivo si es horario.",
  "esf.s3.cap.n": "N > 0: tracción",
  "esf.s3.cap.q": "Q > 0: corte positivo",
  "esf.s3.cap.m": "M > 0: horario (positivo)",
  "esf.s3.n": "alarga la pieza",
  "esf.s3.q": "corte en la sección",
  "esf.s3.m": "flexión positiva",

  "esf.s4.kicker": "04 — Los diagramas",
  "esf.s4.title": "Cómo se arman",
  "esf.s4.p1":
    "Se toma un eje de referencia para cada uno de los esfuerzos y, en correspondencia con cada sección, se llevan en forma perpendicular segmentos que —en determinada escala— representan los valores de N, Q y M. El lugar geométrico de todos esos puntos se denomina diagrama de N, Q o M.",
  "esf.s4.p2":
    "En este simulador los diagramas se trazan con la convención Argentina (UTN) por defecto: el valor negativo se grafica a la izquierda de las columnas y por arriba de las vigas, y el momento flector se dibuja sobre la fibra traccionada, continuo en los nudos.",

  "esf.s5.kicker": "05 — Determinación analítica",
  "esf.s5.title": "Paso a paso",
  "esf.s5.step1.t": "Sustentación",
  "esf.s5.step1.d":
    "Analizar las condiciones de sustentación y determinar si es posible resolverlo.",
  "esf.s5.step2.t": "Diagrama de cuerpo libre",
  "esf.s5.step2.d": "Graficar el diagrama de cuerpo libre.",
  "esf.s5.step3.t": "Ecuaciones de equilibrio",
  "esf.s5.step3.d": "Plantear las tres, o más, ecuaciones de equilibrio.",
  "esf.s5.step4.t": "Reacciones de vínculo",
  "esf.s5.step4.d":
    "Resolver el sistema y determinar las reacciones de vínculo.",
  "esf.s5.step5.t": "Puntos característicos",
  "esf.s5.step5.d":
    "Determinar los puntos característicos de la estructura a analizar y confeccionar la tabla de valores.",
  "esf.s5.step6.t": "Recorrer y graficar",
  "esf.s5.step6.d":
    "Recorrer la estructura calculando los esfuerzos y graficarlos en escala.",

  "esf.s6.kicker": "06 — Ejemplo resuelto",
  "esf.s6.title": "Pórtico en L, empotrado en la base",
  "esf.s6.p1":
    "Columna A–B de 3 m, viga B–C de 4 m, empotramiento en A y una carga P = 10 kN hacia abajo en el extremo libre C. Es el caso donde la terna local se luce: la columna no tiene un ‘arriba’ obvio.",
  "esf.s6.reac.cap":
    "Reacciones en el empotramiento. La carga está a 4 m del eje de la columna, de ahí el momento de 40 kN·m.",
  "esf.s6.cut.t": "El corte, barra por barra",
  "esf.s6.cut.p":
    "Viga B→C (x′ hacia la derecha). Cortamos a distancia s y aislamos el trozo derecho, que sólo tiene la carga P en C:",
  "esf.s6.cut.cap":
    "La carga tracciona la fibra superior de la viga (M < 0, hogging). En la columna el mismo razonamiento da N = −10 (compresión), Q = 0 y M = −40 constante, porque la carga está siempre a 4 m del eje.",
  "esf.s6.diag.t": "Los tres diagramas",
  "esf.s6.diag.n": "Normal. Columna comprimida (−10 kN); viga con N = 0.",
  "esf.s6.diag.q": "Corte. Constante +10 kN en la viga; nulo en la columna.",
  "esf.s6.diag.m":
    "Flector. −40 kN·m constante en la columna, lineal a 0 en la punta. Continuo en el nudo B.",
  "esf.s6.th.bar": "Barra",
  "esf.s6.th.axis": "Terna x′",
  "esf.s6.th.state": "Estado del axil",
  "esf.s6.bar.col": "A→B (columna)",
  "esf.s6.bar.beam": "B→C (viga)",
  "esf.s6.axis.up": "hacia arriba",
  "esf.s6.axis.right": "hacia la derecha",
  "esf.state.compression": "Compresión",
  "esf.state.zero": "Nulo",

  "esf.footer":
    "Definiciones y procedimiento según el apunte de la cátedra (UTN FRBA); los diagramas del simulador siguen la convención Argentina.",

  "flx.link":
    "Flexión: tensiones normales y eje neutro",
  "flx.title":
    "Flexión",
  "flx.lead":
    "Flexión simple, recta y oblicua: de dónde sale la fórmula σ = {M}·{y} / {J}_x, qué es el eje neutro y cómo se usa para verificar y dimensionar una sección. Según el apunte de la cátedra (AMS 2020).",
  "flx.s1.kicker":
    "01 — Definición",
  "flx.s1.title":
    "Flexión simple",
  "flx.s1.p1":
    "Se denomina flexión simple a la forma de solicitación para la cual la reducción al baricentro de la sección considerada, de las fuerzas que actúan a ambos lados de la misma, se limita a dos pares normales al plano de ella, con o sin esfuerzo de corte. De no haber corte se la denomina flexión pura; de lo contrario, flexión y corte.",
  "flx.s1.p2":
    "Se denomina plano de flexión a aquel en el cual actúan los pares flexores, y línea de fuerzas a la traza de dicho plano con el plano de la sección.",
  "flx.s1.normal":
    "La línea de fuerzas coincide con uno de los ejes principales de inercia de la sección: flexión simple normal (recta).",
  "flx.s1.oblique":
    "La línea de fuerzas forma un ángulo α con ese eje: flexión simple oblicua.",
  "flx.s1.figa":
    "La sección con sus ejes principales {x} e {y} y la línea de fuerzas (en rojo). En flexión normal la línea de fuerzas está sobre un eje principal (α = 0); en flexión oblicua está girada un ángulo α respecto de él, como se dibuja acá desde el eje {y}.",
  "flx.s2.kicker":
    "02 — Repaso",
  "flx.s2.title":
    "Ejes principales de inercia",
  "flx.s2.p1":
    "Entre todos los pares de ejes que pasan por un punto, los momentos de inercia de una sección alcanzan su máximo y su mínimo respecto de dos ejes perpendiculares entre sí: los ejes principales de inercia. El momento centrífugo respecto de ellos es nulo, y los momentos correspondientes son los momentos principales de inercia.",
  "flx.s2.p2":
    "Cuando los dos momentos principales son distintos, ese par ortogonal es único. Cuando son iguales (un círculo, un cuadrado) todo par ortogonal que pase por el baricentro es principal.",
  "flx.s2.fig":
    "Un IPB 200 como ejemplo. Sus dos ejes de simetría, {x} e {y}, son ejes principales de inercia ({J}_xy = 0). Los momentos son distintos, {J}_x = 5 700 cm⁴ (el eje fuerte, {J}_max) y {J}_y = 2 000 cm⁴ (el débil, {J}_min), así que este par ortogonal es el único principal.",
  "flx.s3.kicker":
    "03 — Flexión recta",
  "flx.s3.title":
    "Cuándo una barra trabaja a flexión recta",
  "flx.s3.intro":
    "Una barra supuesta horizontal trabaja a flexión recta cuando se cumple lo siguiente:",
  "flx.s3.a":
    "El eje de la barra es recto o de pequeña curvatura.",
  "flx.s3.b":
    "La barra tiene un plano α de simetría vertical.",
  "flx.s3.c":
    "Las cargas {P}_i actúan perpendicularmente al eje de la barra y se hallan en el plano α.",
  "flx.s3.note":
    "El plano α es el plano de fuerzas (de flexión) y el eje {y}–{y} es eje de simetría de la pieza, siendo eje principal de inercia: puede ser el que tiene el {J}_max o el {J}_min.",
  "flx.s3.fig":
    "Una barra en flexión recta, como en el croquis del apunte: su plano de simetría vertical α (sombreado) contiene el eje geométrico de la barra, el eje de simetría {y} de la sección y las cargas {P}_i, perpendiculares al eje. El par flector {M} actúa en ese plano.",
  "flx.s3.fig.plane":
    "plano α",
  "flx.s3.fig.sym":
    "eje de simetría de la sección",
  "flx.s3.fig.axis":
    "eje geométrico",
  "flx.s4.kicker":
    "04 — Deformación",
  "flx.s4.title":
    "El eje neutro",
  "flx.s4.p1":
    "El eje longitudinal de la pieza se curva bajo la acción del sistema de fuerzas {P}_i. Las secciones CD y EF, que originalmente formaban un rectángulo, luego de cargada la viga forman un trapecio: la distancia CE es menor que la original y la distancia DF ha aumentado. La parte superior se ha comprimido y la inferior se ha traccionado.",
  "flx.s4.p2":
    "Entre ambas fibras extremas hay entonces una fibra media que no ha sufrido deformación y por lo tanto no tiene tensión: el eje neutro (E.N.) de la pieza.",
  "flx.s4.fig":
    "Antes y después de flexar: la fibra superior se acorta (compresión), la inferior se alarga (tracción) y el eje neutro conserva su longitud.",
  "flx.s4.fig.tension":
    "tracción",
  "flx.s4.fig.compression":
    "compresión",
  "flx.s4.fig.na":
    "E.N.",
  "flx.s5.kicker":
    "05 — La fórmula",
  "flx.s5.title":
    "Del equilibrio a σ = {M}·{y} / {J}_x",
  "flx.s5.p1":
    "Un elemento de área {dA} situado a una distancia {y} del eje neutro está solicitado por un esfuerzo interior σ·{dA}, siendo σ la tensión en ese elemento: de tracción o de compresión según se halle abajo o arriba del E.N. Para que la sección esté en equilibrio, la suma de todos los esfuerzos interiores debe ser nula y la suma de sus momentos respecto al E.N. debe ser igual al momento M de las fuerzas exteriores en la sección:",
  "flx.s5.p2":
    "Una fibra a una distancia {y} del E.N. varía su longitud en proporción a esa distancia. Si σ_1 es la tensión sobre la unidad de área distante 1 del E.N. y σ la de la distante {y}:",
  "flx.s5.p3":
    "Reemplazando σ = σ_1·{y} en (1) y (2):",
  "flx.s5.p4":
    "Como σ_1 ≠ 0, de (4) resulta ∫{y} {dA} = 0 (6): el momento estático del área es nulo, por lo tanto el eje neutro es un eje baricéntrico. El eje {X}–{X} está en la sección transversal y cruza el eje longitudinal de la barra en el baricentro.",
  "flx.s5.p5":
    "En (5) la integral ∫{y}² {dA} = {J}_x es el momento de inercia de la sección respecto al eje neutro {X}–{X}, de modo que {M} = σ_1·{J}_x y, de (3):",
  "flx.s5.p6":
    "Esta fórmula da la tensión σ en un punto genérico a distancia {y} de una sección solicitada por un momento M. Por seguridad se toma {M}_max junto con la fibra más alejada del eje neutro, v:",
  "flx.s5.p7":
    "{J}_x / v se denomina momento resistente de la sección {W}_x (cm³), y la fórmula queda:",
  "flx.s6.kicker":
    "06 — Uso",
  "flx.s6.title":
    "Verificación y dimensionado",
  "flx.s6.ver":
    "Verificación",
  "flx.s6.siz":
    "Dimensionado",
  "flx.s6.p1":
    "Si el centro de gravedad de la sección no está a mitad de la altura del perfil habrá dos módulos resistentes, {W}_1 = {J}_x / v_1 y {W}_2 = {J}_x / v_2, y por seguridad se usa el menor.",
  "flx.s6.p2":
    "Es exactamente la verificación que hace la pestaña de resultados de la app para una barra con sección (σ = |N|/{A} + |M|·100/{S}_x ≤ σ_adm).",
  "flx.footer":
    "Transcripto y ordenado del apunte “Flexión AMS 2020” de la cátedra; la numeración de las ecuaciones es la del apunte.",

  "tor.link":
    "Torsión: tensión tangencial, giro y dimensionado de ejes",
  "tor.title":
    "Torsión de ejes circulares",
  "tor.lead":
    "Barras rectas de sección circular bajo un momento torsor {M}_t: la distorsión γ, la tensión τ = {M}_t·ρ / {J}_0, el ángulo de torsión φ y cómo verificar o dimensionar un eje macizo o hueco. Según Raffo, Estática y Resistencia de Materiales, cap. XXIII.",
  "tor.s1.kicker":
    "01 — Definición",
  "tor.s1.title":
    "Torsión simple",
  "tor.s1.p1":
    "Un sólido trabaja a torsión simple si las fuerzas de un lado de la sección se reducen a una única cupla situada en el plano de esa sección. Su momento {M}_t es el momento torsor. El caso más común es una pieza recta solicitada en sus extremos por cuplas de igual intensidad y sentido opuesto, cada una en el plano de una sección extrema; o una pieza empotrada en un extremo y torsionada por una cupla en el otro, donde el empotramiento aporta la cupla de reacción opuesta. Los árboles de transmisión de las máquinas son el ejemplo típico.",
  "tor.s1.p2":
    "Aquí se estudia la torsión circular recta: un prisma de sección circular constante, maciza o hueca.",
  "tor.s2.kicker":
    "02 — Qué hace la barra",
  "tor.s2.title":
    "Hipótesis y deformación",
  "tor.s2.p1":
    "Sea una barra empotrada en un extremo y torsionada por {M}_t en el otro. La experiencia muestra que:",
  "tor.s2.h1":
    "El eje geométrico sigue siendo recto.",
  "tor.s2.h2":
    "Las demás fibras longitudinales se transforman en hélices.",
  "tor.s2.h3":
    "Cada sección recta permanece plana y perpendicular al eje: toda la sección simplemente gira en torno a su centro O.",
  "tor.s2.p2":
    "Así, un punto B de una sección a distancia l del empotramiento pasa a {B}′ siguiendo un arco, y la fibra recta BB_0 se inclina la distorsión γ. La sección ha girado un ángulo φ (radianes) respecto de la empotrada.",
  "tor.s2.fig":
    "Sección antes y después de torsionar: el punto a radio ρ se mueve sobre un arco de ángulo φ, y la fibra de longitud l se inclina γ.",
  "tor.s2.p3":
    "Por geometría, el arco BB′ es ρ·φ y también γ·{l}, de donde:",
  "tor.s3.kicker":
    "03 — Tensión",
  "tor.s3.title":
    "De la distorsión a τ = {M}_t·ρ / {J}_0",
  "tor.s3.p1":
    "Distorsión y tensión tangencial se vinculan por la ley de Hooke al corte, con el módulo de elasticidad transversal G (kg/cm²), relacionado con E por {G} = 0,385·{E} (cerca de 0,4·{E} para el acero, valor que usan los ejemplos):",
  "tor.s3.p2":
    "Al reemplazar γ = ρ·φ/{l} se ve que τ es proporcional a la distancia ρ al centro: nula en el centro, máxima en las fibras exteriores.",
  "tor.s3.p3":
    "Para equilibrar el momento torsor, el momento de la fuerza elemental τ·{dA} a distancia ρ respecto de O, sumado en toda la sección, debe valer {M}_t. Como G y φ/{l} son constantes:",
  "tor.s3.p4":
    "donde {J}_0 = ∫ρ² {dA} es el momento de inercia polar. Resulta φ/{l} = {M}_t / ({G}·{J}_0), el ángulo unitario de torsión; el producto {G}·{J}_0 es el módulo de rigidez a la torsión. Eliminando φ/{l} queda la ecuación de resistencia, análoga a σ = {M}·{y} / {J}_x de la flexión (vale solo para secciones circulares):",
  "tor.s3.fig":
    "τ crece linealmente con ρ: nula en el centro, τ_max en la superficie.",
  "tor.s4.kicker":
    "04 — Sección maciza",
  "tor.s4.title":
    "Las fórmulas de uso",
  "tor.s4.p1":
    "Para un círculo macizo {J}_0 = π·{D}⁴/32. Con ρ = {D}/2 en la superficie:",
  "tor.s4.p2":
    "Y el ángulo total de torsión de una barra de longitud l, en radianes (multiplicar por 180/π para grados):",
  "tor.s4.p3":
    "Unidades: {M}_t en kg·cm, l y D en cm, G en kg/cm², {J}_0 en cm⁴, φ en radianes. Ojo con los kg·m: 1 kg·m = 100 kg·cm.",
  "tor.s5.kicker":
    "05 — Sección hueca",
  "tor.s5.title":
    "Ejes circulares huecos",
  "tor.s5.p1":
    "Vale el mismo procedimiento. Con diámetro exterior {D}_e, interior {D}_i y n = {D}_i / {D}_e:",
  "tor.s5.p2":
    "El material cercano al centro casi no trabaja, así que un eje hueco pesa menos para la misma τ_max. A igual momento torsor e igual τ_max resulta {D} = {D}_e·∛(1 − n⁴). Para {D}_e = 40 cm y {D}_i = 20 cm (n = 1/2) el eje macizo es D ≈ 39 cm, y el hueco pesa alrededor del 79 % (áreas 40² − 20² contra 39²): unos 20 % más económico.",
  "tor.s6.kicker":
    "06 — Árboles de transmisión",
  "tor.s6.title":
    "Dimensionar un eje a partir de la potencia",
  "tor.s6.p1":
    "El momento torsor sale de la potencia N (en CV) y las revoluciones por minuto n. Con {P} = 7500·{N} kg·cm/s y ω = π·n/30:",
  "tor.s6.p2":
    "y, reemplazando en la fórmula de dimensionado, el diámetro mínimo del árbol (sin considerar la flexión de las poleas ni el peso propio):",
  "tor.s7.kicker":
    "07 — Ejemplos resueltos",
  "tor.s7.title":
    "Dos ejercicios",
  "tor.s7.e1.title":
    "Verificar una barra",
  "tor.s7.e1.p":
    "Barra redonda de acero, {D} = 6 cm, {l} = 3 m, {M}_t = 200 kg·m. Hallar τ_max y φ. {G} = 0,4·2 100 000 = 840 000 kg/cm².",
  "tor.s7.e1.r":
    "{M}_t = 20 000 kg·cm\n{J}_0 = π·6⁴/32 = 127 cm⁴\nτ_max = 16·20 000 / (π·6³) ≈ 472 kg/cm²\nφ = 20 000·300 / (840 000·127) = 0,056 rad ≈ 3°12′.",
  "tor.s7.e2.title":
    "Dimensionar una barra",
  "tor.s7.e2.p":
    "Barra de acero, {l} = 2 m, cargada por una fuerza de 500 kg con brazo de 120 cm en el extremo libre. τ_adm = 600 kg/cm², {G} = 800 000 kg/cm². Hallar D y φ.",
  "tor.s7.e2.r":
    "{M}_t = 500·120 = 60 000 kg·cm\n{R} = ∛(2·60 000 / (π·600)) ≈ 4 cm, o sea {D} = 8 cm\n{J}_0 = π·8⁴/32 ≈ 402 cm⁴\nφ = 60 000·200 / (800 000·402) ≈ 0,037 rad ≈ 2°7′.",
  "tor.note":
    "Una aclaración sobre la fuente: el libro imprime τ_max = 549 kg/cm² en el primer ejercicio, pero con su propia fórmula da 472 kg/cm²; el valor de arriba está recalculado.",
  "tor.footer":
    "Resumido y recalculado a partir de Raffo, C. M., Estática y Resistencia de Materiales (cap. XXIII, Torsión); no se conserva la numeración de las ecuaciones.",
  "axl.link":
    "Esfuerzo axil: σ = N/A y alargamiento",
  "axl.title":
    "Esfuerzo axil (tracción y compresión)",
  "axl.lead":
    "Tracción y compresión simple: las hipótesis que hacen uniforme a σ = {N}/{A}, las fórmulas de dimensionado y verificación, el alargamiento Δ{l} = {N}·{l}/({A}·{E}), el peso propio y tres ejercicios resueltos. Según el apunte “Axil AMS” de la cátedra.",
  "axl.s1.kicker":
    "01 — Definición",
  "axl.s1.title":
    "Solicitación axil simple",
  "axl.s1.p1":
    "Una barra trabaja a tracción o compresión simple cuando la carga P se aplica en el baricentro y vale N en toda la sección, con {Q} = {M}_f = {M}_t = 0. (El apunte llama F al área; acá es A, para no confundirla con una fuerza.)",
  "axl.s1.p2":
    "El equilibrio de la sección da seis condiciones. Solo la primera no es nula:",
  "axl.s1.e1":
    "{N} = ∫ σ {dA}",
  "axl.s1.e2":
    "0 = ∫ τ_xy {dA}        0 = ∫ τ_xz {dA}",
  "axl.s1.e3":
    "0 = ∫ (τ_xz·{y} − τ_xy·{z}) {dA}",
  "axl.s1.e4":
    "0 = ∫ σ·{z} {dA}        0 = ∫ σ·{y} {dA}",
  "axl.s2.kicker":
    "02 — Hipótesis",
  "axl.s2.title":
    "Por qué σ es uniforme",
  "axl.s2.h1":
    "Ley de Hooke: σ = {E}·ε, con {E} = tan α la pendiente de la recta σ–ε.",
  "axl.s2.h2":
    "Saint-Venant: la sección normal al eje se mantiene plana y paralela a sí misma luego de la deformación, si está alejada de los extremos; por lo tanto no hay concentración de tensiones.",
  "axl.s2.p1":
    "Las distorsiones deben ser entonces nulas o constantes. (γ es la distorsión angular: el cambio de un ángulo recto del elemento, en radianes, con τ = G·γ; no confundir con el peso específico γ de la sección 04.) Si γ = 0 entonces τ = 0. Si γ fuera una constante no nula, τ sería constante y no podría cumplirse ∫τ {dA} = 0. Luego τ_xy = τ_xz = 0 y las condiciones 2, 3 y 4 se verifican idénticamente.",
  "axl.s2.p2":
    "Como las secciones se desplazan paralelamente, ε = Δ{l}/{l} es constante y por lo tanto σ = {E}·ε también. Entonces ∫σ·{z} {dA} = σ·∫{z} {dA} y ∫σ·{y} {dA} = σ·∫{y} {dA} son los momentos estáticos del área respecto de los ejes baricéntricos {y} y {z}: nulos, así que se verifican la 5 y la 6. La primera da σ·{A} = {N}.",
  "axl.fig":
    "Una barra bajo N: toda sección recta soporta la misma σ = {N}/{A}.",
  "axl.fig2":
    "Un elemento de la barra. Bajo carga axil sus ángulos rectos siguen siendo rectos: la distorsión es γ = 0, por lo tanto τ = 0 y sobre sus caras solo actúa σ (izquierda). Un elemento distorsionado (γ ≠ 0, derecha, no es el caso) tendría τ.",
  "axl.fig3":
    "La sección recta vista de frente. Sobre ella solo actúa σ_x (el eje x sale de la hoja); las dos componentes de la tensión de corte, τ_xy (según y) y τ_xz (según z), son nulas.",
  "axl.s3.kicker":
    "03 — Fórmulas",
  "axl.s3.title":
    "Dimensionado, verificación y alargamiento",
  "axl.s3.sizing":
    "Dimensionado",
  "axl.s3.ver":
    "Verificación",
  "axl.s3.p1":
    "El alargamiento sale de σ = {E}·ε con ε = Δ{l}/{l}, o sea {N}/{A} = {E}·Δ{l}/{l}:",
  "axl.s3.sign":
    "Signo: en compresión N es negativo, así que el dimensionado y la verificación usan |N| y |σ|; el N con signo se conserva para el alargamiento (un acortamiento).",
  "axl.s3.p2":
    "Límites de validez de estas fórmulas:",
  "axl.s3.l1":
    "Solo para la zona elástica del material.",
  "axl.s3.l2":
    "Solo para la carga centrada, con reparto uniforme de tensiones.",
  "axl.s3.l3":
    "En compresión, solo para barras cortas (las largas pandean).",
  "axl.s3.l4":
    "No interviene el peso propio de la barra (ver más abajo).",
  "axl.s3.l5":
    "Los orificios concentran tensiones y debilitan la barra.",
  "axl.s4.kicker":
    "04 — Datos del acero",
  "axl.s4.title":
    "Valores que usa la cátedra",
  "axl.s4.th.mat":
    "Acero",
  "axl.s4.th.yield":
    "Tensión de rotura",
  "axl.s4.th.adm":
    "σ_adm",
  "axl.s4.p1":
    "{E} = 2 100 000 kg/cm² y γ = 7 800 kg/m³ (acá γ es el peso específico, peso por volumen, no la distorsión) para todos los aceros. El coeficiente de seguridad es ν = 3: σ_adm es aproximadamente la tensión de rotura dividida por 3 (3 700 / 3 ≈ 1 233 → 1 200). El número del nombre, St 37, es esa resistencia en kg/mm².",
  "axl.s5.kicker":
    "05 — Peso propio",
  "axl.s5.title":
    "Cuando el peso de la barra cuenta",
  "axl.s5.p1":
    "Si interviene el peso propio, el peso por unidad de área en el extremo superior es γ·{l} ({l}, la longitud de la barra colgada), y se suma a la tensión:",
  "axl.s5.p2":
    "Unidades: con γ en kg/m³ y l en m, γ·{l} sale en kg/m². Dividí por 10 000 para tener kg/cm² antes de combinarlo con σ_adm.",
  "axl.s6.kicker":
    "06 — Ejercicios resueltos",
  "axl.s6.title":
    "Tres ejercicios",
  "axl.s6.e1.title":
    "Dimensionar un cable y su alargamiento",
  "axl.s6.e1.p":
    "Un cable de acero pasa por poleas a lo largo de 7 m + 10 m + 6 m + 2 m y sostiene 5 000 kg. σ_adm = 1 400 kg/cm², {E} = 2 100 000 kg/cm². Hallar el radio y el alargamiento. Luego, el radio necesario para que el alargamiento sea el 10 % de ese valor.",
  "axl.s6.e1.r":
    "{A}_nec = 5 000 / 1 400 = 3,57 cm² = π·r² → r = 1,066 cm\nLongitud total 700 + 1 000 + 600 + 200 = 2 500 cm\nΔ{l} = 5 000·2 500 / (3,57·2 100 000) = 1,67 cm\nPara Δ{l}′ = 0,167 cm: {A} = 5 000·2 500 / (0,167·2 100 000) = 35,7 cm² → r = 3,37 cm.",
  "axl.s6.e2.title":
    "Carga admisible de un alambre",
  "axl.s6.e2.p":
    "Un alambre colgado de 6 m, radio 0,50 cm, σ_adm = 1 600 kg/cm². Hallar la carga admisible.",
  "axl.s6.e2.r":
    "{A} = π·0,5² = 0,7854 cm²\n{F}_adm = σ_adm·{A} = 1 600·0,7854 = 1 256,6 kg.",
  "axl.s6.e3.title":
    "Alargamiento impuesto",
  "axl.s6.e3.p":
    "El mismo cable ({A} = 3,57 cm², {l} = 25 m) se fuerza a alargarse 5 cm. ¿Qué carga implica y es admisible?",
  "axl.s6.e3.r":
    "{F} = Δ{l}·{A}·{E} / {l} = 5·3,57·2 100 000 / 2 500 ≈ 15 000 kg\nσ = {F}/{A} ≈ 4 202 kg/cm² > σ_adm = 1 400: NO verifica.",
  "axl.footer":
    "Transcripto del apunte manuscrito “Axil AMS” de la cátedra; los números de los ejercicios se recalcularon y coinciden con el apunte.",
  "fla.link":
    "Flecha: deformación de vigas",
  "fla.title":
    "Flecha de vigas",
  "fla.lead":
    "De la curvatura 1/ρ = {M}/({E}·{J}) a la elástica y a la flecha f = ∫{M}·{x} {dx}/({E}·{J}), más los siete casos habituales y una calculadora. Según el apunte “Flecha AMS 2020” de la cátedra.",
  "fla.s1.kicker":
    "01 — Curvatura",
  "fla.s1.title":
    "Deformaciones en la flexión pura normal",
  "fla.s1.p1":
    "Una sección de la viga gira alrededor de su eje neutro. Por semejanza de triángulos, una fibra a distancia {y} del eje neutro tiene una deformación específica ε = {y}/ρ, donde ρ es el radio de curvatura del eje de la viga ({C} es el centro de curvatura):",
  "fla.s1.e1":
    "1/ρ = ε / {y}",
  "fla.s1.p2":
    "Con la ley de Hooke ε = σ/{E} y la tensión de flexión σ = {M}·{y}/{J}_x:",
  "fla.s1.e2":
    "ε = σ/{E} = {M}·{y} / ({J}_x·{E})",
  "fla.s1.p3":
    "Reemplazando resulta la curvatura, y el radio, cuyas unidades cierran: (kg/cm²)·cm⁴ / (kg·cm) = cm.",
  "fla.s1.fig":
    "Un elemento {ds} del eje de la viga: ρ es el radio de curvatura, dθ el ángulo entre las dos secciones.",
  "fla.s2.kicker":
    "02 — Elástica",
  "fla.s2.title":
    "La ecuación diferencial",
  "fla.s2.p1":
    "Para un elemento del eje, {ds} = ρ·{d}θ, o sea 1/ρ = dθ/{ds}, y para pendientes chicas {ds} ≈ {dz}. Además tg θ = {dy}/{dz} ≈ θ. Entonces:",
  "fla.s2.e1":
    "1/ρ = dθ/{dz} = {d}²{y}/{dz}²",
  "fla.s2.p2":
    "Con los ejes que adopta el apunte ({z} crece mientras θ decrece) el signo es negativo, 1/ρ = −{d}²{y}/{dz}², e igualando con la curvatura queda la ecuación diferencial de la línea elástica:",
  "fla.s2.p3":
    "Integrándola una vez se obtiene la pendiente θ({z}), y dos veces, la flecha {y}({z}), con las constantes de integración fijadas por los vínculos.",
  "fla.s3.kicker":
    "03 — Flecha en un punto",
  "fla.s3.title":
    "La flecha como integral",
  "fla.s3.p1":
    "Sea un elemento CD de longitud {dx} a distancia {x} del extremo donde se quiere la flecha. Las dos secciones giran un ángulo relativo dα, con {dx} = ρ·{d}α, o sea dα = {dx}/ρ. La tangente en D se aparta de la de C, en el extremo, en:",
  "fla.s3.p2":
    "y sumando en toda la longitud:",
  "fla.s3.p3":
    "Es el momento del diagrama {M}/({E}·{J}) respecto del extremo donde se mide la flecha: el primer teorema del área de momentos. En una ménsula, con {x} desde el extremo libre, da f directamente.",
  "fla.s4.kicker":
    "04 — Casos habituales",
  "fla.s4.title":
    "Los siete casos",
  "fla.s4.p1":
    "Flecha máxima de las vigas más comunes. En todos l es la luz, E el módulo de elasticidad y {J}_x el momento de inercia; q, P y p son la carga ({p} es la ordenada máxima de una carga triangular).",
  "fla.case.ss-udl":
    "Simplemente apoyada con carga repartida",
  "fla.case.ss-point":
    "Simplemente apoyada con carga concentrada al centro",
  "fla.case.cant-udl":
    "Empotrada con carga distribuida",
  "fla.case.cant-point":
    "Empotrada con carga concentrada en el extremo libre",
  "fla.case.cant-tri-down":
    "Empotrada con carga triangular decreciente (máx. en el empotramiento)",
  "fla.case.cant-tri-up":
    "Empotrada con carga triangular creciente (máx. en el extremo libre)",
  "fla.case.ss-tri":
    "Simplemente apoyada con diagrama triangular",
  "fla.case.ss-tri.z":
    "El máximo está a z = 0,519·l del extremo donde la carga es nula.",
  "fla.s4.note":
    "Cada coeficiente se verifica en los tests de la app contra una doble integración numérica de {M}/({E}·{J}).",
  "fla.calc.title":
    "Calculadora",
  "fla.calc.case":
    "Caso",
  "fla.calc.load.point":
    "P (kg)",
  "fla.calc.load.dist":
    "carga (kg/cm)",
  "fla.calc.l":
    "l (cm)",
  "fla.calc.E":
    "E (kg/cm²)",
  "fla.calc.J":
    "J_x (cm⁴)",
  "fla.calc.result":
    "f_max",
  "fla.calc.ratio":
    "= l / ",
  "fla.footer":
    "Transcripto del apunte manuscrito “Flecha AMS 2020” de la cátedra.",
  "shr.link":
    "Corte en flexión: tensiones tangenciales (Jourawski)",
  "shr.title":
    "Tensiones de corte en la flexión",
  "shr.lead":
    "Del corte puro y el teorema de Cauchy a la fórmula de Jourawski–Colignon τ = {Q}·{S}/({J}·s), la distribución parabólica en un rectángulo y el perfil doble T. Según el apunte “Tensiones de corte en la flexión” de la cátedra.",
  "shr.s1.kicker":
    "01 — Corte puro",
  "shr.s1.title":
    "Corte puro",
  "shr.s1.p1":
    "El corte puro se produce, exacta o aproximadamente, en la cizalladura y en remaches o tornillos que unen chapas sometidas a fuerzas de tracción: la tensión se toma uniforme en el área A que resiste,",
  "shr.s1.e1":
    "τ = {Q} / {A}",
  "shr.s1.p2":
    "(El apunte escribe la tensión tangencial con la misma letra que la normal; acá τ es siempre tangencial.)",
  "shr.s2.kicker":
    "02 — Cauchy",
  "shr.s2.title":
    "Teorema de Cauchy y tensiones de resbalamiento",
  "shr.s2.p1":
    "En dos planos normales cuya intersección define una arista, las componentes normales a ésta de las tensiones tangenciales que actúan en dichos planos son de igual intensidad y concurren o se alejan de la arista:",
  "shr.s2.e1":
    "τ_xy = τ_yx        τ_xz = τ_zx        τ_yz = τ_zy",
  "shr.s2.p2":
    "En una viga sometida a corte y momento, las tensiones horizontales necesarias para mantener el equilibrio producirían un deslizamiento en planos horizontales: el corte en planos verticales implica necesariamente corte en planos horizontales, y viceversa. Son las tensiones de resbalamiento τ_L, presentes en todas las fibras (la imagen es la de tablones apilados que resbalan unos contra otros).",
  "shr.s2.p3":
    "El corte Q en una sección es la proyección, perpendicular al eje de la barra, de la resultante de todas las fuerzas que actúan a la izquierda de la sección considerada; por razones de equilibrio, la de las fuerzas de la derecha es igual y opuesta, y actúa sobre una sección infinitamente próxima.",
  "shr.s2.fig":
    "Cauchy: sobre dos planos perpendiculares las tensiones de corte τ_xy y τ_yx son iguales; las dos flechas van hacia la arista común (acá la de arriba a la derecha) o las dos se alejan de ella.",
  "shr.s3.fig":
    "Rebanada {dx} de la viga: las tensiones normales dan {N}_Ω en la sección 1 y {N}_Ω + {dN}_Ω en la 2 sobre el área rayada Ω, a distancia {y} del eje neutro; la diferencia {dN}_Ω la equilibra la fuerza de corte {dT} sobre el corte.",
  "shr.steps.title":
    "Paso a paso: los cortes que le hacemos a la viga",
  "shr.steps.1":
    "Cortamos la viga con dos secciones, 1 y 2, separadas dx. La rebanada queda en equilibrio con M y Q en la cara 1 y M + dM y Q en la cara 2: el corte casi no cambia en dx, pero el momento crece dM = Q·dx.",
  "shr.steps.2":
    "Los momentos producen tensiones normales lineales, nulas en el eje neutro: σ = M·y/J_x en la cara 1 y σ + dσ = (M + dM)·y/J_x en la cara 2, un poco mayor.",
  "shr.steps.3":
    "Cortamos la rebanada con una superficie paralela al eje, a distancia y del eje neutro. De costado se ve como una línea; en la sección transversal es la curva de ancho s. Arriba queda la parte Ω.",
  "shr.steps.4":
    "La superficie del corte en perspectiva: la curva s de la sección transversal desplazada a lo largo de dx, paralela al eje. Eso es lo que significa “cilíndrica” acá (una curva cualquiera, no solo un círculo). Si s es una recta (rectángulo, doble T) la superficie es un plano, un caso particular; si es una curva cualquiera, la superficie es curva. En los dos casos la parte Ω tiene la misma forma en la cara 1 y en la cara 2. La distancia dx se mide a lo largo del eje, entre la cara 1 (la de frente, donde está dibujada la curva s) y la cara 2 (la de atrás). Las τ chicas son las tensiones de corte: sobre la superficie del corte son paralelas al eje (son las que equilibran {dN}_Ω), y sobre la sección son perpendiculares a la curva s, las dos apuntando hacia afuera de su arista común (Cauchy).",
  "shr.steps.side":
    "vista lateral",
  "shr.steps.section":
    "sección transversal",
  "shr.steps.5":
    "Aislamos la parte Ω: las tensiones normales sobre ella dan {N}_Ω en la cara 1 y {N}_Ω + {dN}_Ω en la 2 (no es la misma fuerza porque el momento cambió, dM = Q·dx), y la fuerza de corte dT sobre el corte equilibra la diferencia, dT = {dN}_Ω.",
  "shr.steps.plane":
    "s recta: un plano",
  "shr.steps.curved":
    "s curva: superficie curva",
  "shr.steps.axis":
    "eje",
  "shr.s3.kicker":
    "03 — Jourawski",
  "shr.s3.title":
    "La fórmula de Jourawski–Colignon",
  "shr.s3.p1":
    "La existencia del corte origina tensiones tangenciales en el plano de la sección. Sea una viga de sección constante y una rebanada de largo {dx} entre las secciones 1 y 2. Por la flexión, a una distancia {y} del eje neutro la tensión es σ = {M}·{y}/{J}_x en la sección 1 y σ + dσ = ({M} + {dM})·{y}/{J}_x en la 2.",
  "shr.s3.why":
    "No está en el apunte, pero es lo que explica por qué hay corte: acá {N}_Ω (N en el apunte) es la fuerza que dan las tensiones normales sobre la parte Ω solamente (no la fuerza axial de la barra, que es nula en flexión), y {N}_Ω = ({M}/{J}_x)·{S}_x. Entre las caras 1 y 2 el momento pasa de {M} a {M} + {dM}, y ese cambio es el esfuerzo de corte: {dM} = {Q}·{dx}. Por eso {dN}_Ω = ({dM}/{J}_x)·{S}_x = {Q}·{dx}·{S}_x/{J}_x no es cero: porque {Q} no es cero. En flexión pura ({Q} = 0) las dos fuerzas son iguales, {dN}_Ω = 0, no hace falta ninguna fuerza {dT} sobre el corte y no hay tensión tangencial.",
  "shr.s3.why.ex":
    "Ejemplo: rectángulo de 10 × 20 cm, corte a y = 5 cm sobre el eje neutro: S_x = 10·5·7,5 = 375 cm³, J_x = 10·20³/12 = 6 667 cm⁴. Con M = 100 000 kg·cm la parte Ω soporta {N}_Ω ≈ 5 625 kg; con M + dM = 101 000 kg·cm, {N}_Ω + {dN}_Ω ≈ 5 681 kg. La diferencia {dN}_Ω ≈ 56 kg es la que tiene que equilibrar dT ({dN}_Ω = dM·S_x/J_x = 1 000·375/6 667).",
  "shr.s3.p2":
    "Ahora separamos una parte de la rebanada por una superficie cilíndrica de ancho s. En la parte rayada (área Ω) las tensiones normales generan una fuerza {N}_Ω en la sección 1 y {N}_Ω + {dN}_Ω en la 2; ambas son coaxiales y su resultante es",
  "shr.s3.e1":
    "{dN}_Ω = ∫Ω ({dM}/{J}_x)·{y} dΩ",
  "shr.s3.p3":
    "Esa fuerza tiende a deslizar la parte superior respecto del resto. A esa acción se oponen tensiones tangenciales τ que actúan en la superficie de separación; son paralelas al eje de la pieza y varían en forma continua. Siendo s la longitud de la curva de intersección de la superficie con el plano de la sección, {dT} = {dx}·∫τ {ds}, y por equilibrio {dT} = {dN}_Ω:",
  "shr.s3.e2":
    "({dM}/{J}_x)·∫Ω {y} dΩ = {dx}·∫s τ {ds}",
  "shr.s3.p4":
    "La integral de la izquierda es el momento estático {S}_x del área Ω respecto del eje neutro, y la de la derecha es τ_m·s, con τ_m el valor medio de τ a lo largo de s. Como {dM}/{dx} = {Q}:",
  "shr.s3.p5":
    "Por el teorema de Cauchy, estas tensiones de resbalamiento longitudinal dan origen, en el plano de la sección, a tensiones tangenciales normales a la curva s en cada punto; τ_m es su valor medio. {S}_x es el momento estático de la parte de la sección a un lado del corte, y s es el ancho del corte.",
  "shr.s4.kicker":
    "04 — Rectángulo",
  "shr.s4.title":
    "Distribución en una sección rectangular",
  "shr.s4.p1":
    "Para b × h, con el corte a una altura {y} sobre el eje neutro, s = {b}, {J}_x = {b}·{h}³/12 y el momento estático de la parte superior es {S}_x = {b}·({h}/2 − {y})·[({h}/2 − {y})/2 + {y}] = ½·{b}·({h}²/4 − {y}²). Reemplazando:",
  "shr.s4.p2":
    "La distribución es una parábola, nula en las fibras extremas y máxima en el eje neutro ({y} = 0):",
  "shr.s4.p3":
    "o sea un 50 % más que el corte medio {Q}/superficie.",
  "shr.s4.ex":
    "Ejemplo: {b} = 10 cm, {h} = 20 cm, {Q} = 1 000 kg → medio {Q}/{A} = 5 kg/cm², τ_max = 1,5·1 000 / 200 = 7,5 kg/cm².",
  "shr.s4.fig":
    "Rectángulo: τ es parabólica, con máximo en el eje neutro.",
  "shr.s5.kicker":
    "05 — Doble T",
  "shr.s5.title":
    "Perfil doble T",
  "shr.s5.p1":
    "Con ancho de ala b, altura total h, altura libre {h}_0 entre alas (el alma tiene espesor δ_1 y cada ala δ) y {J}_x de todo el perfil, la misma fórmula da, para un corte por el ala y por el alma:",
  "shr.s5.flange":
    "En el ala",
  "shr.s5.web":
    "En el alma",
  "shr.s5.p2":
    "En la unión del alma con el ala el ancho del corte pasa de b a δ_1, así que τ salta en el factor {b}/δ_1: el alma absorbe casi todo el corte, y en las alas las tensiones son chicas. Por eso, en la práctica, el corte de una viga doble T se verifica como Q dividido el área del alma.",
  "shr.s5.fig":
    "Doble T: τ es chica en las alas, salta en la unión y es casi constante en el alma.",
  "shr.footer":
    "Transcripto del apunte manuscrito “Tensiones de corte en la flexión” de la cátedra; las fórmulas se verifican en los tests (las tensiones suman {Q}).",

  "pln.link":
    "Superficies planas: baricentro, inercia y Steiner",
  "pln.title":
    "Momentos de superficies planas",
  "pln.lead":
    "Momentos estáticos y baricentros, momentos de inercia, el teorema de Steiner (ejes paralelos), ejes rotados y ejes principales. Según el apunte “Momentos de superficies planas” de la cátedra.",
  "pln.s1.kicker":
    "01 — Primer orden",
  "pln.s1.title":
    "Momentos estáticos",
  "pln.s1.p1":
    "El momento estático (o de primer orden) de una superficie plana respecto de un eje de su plano es el producto del valor de la superficie por la distancia desde su centro de gravedad al eje. Para un diferencial {dA} de coordenadas {x}, {y}:",
  "pln.s1.e1":
    "{S}_x = ∫ {y} {dA}        {S}_y = ∫ x {dA}",
  "pln.s1.p2":
    "Unidades: cm³ para superficies (distancia × superficie), kg·cm para masas.",
  "pln.s1.p3":
    "Ejemplo, un rectángulo b × h apoyado sobre el eje X: {dA} = {b}·{dy}, entonces {S}_x = {b}·∫₀^h {y} {dy} = {b}·{h}²/2. Respecto de un eje horizontal baricéntrico la integral va de −{h}/2 a +{h}/2 y da cero: por cada elemento por encima del eje hay otro a igual distancia por debajo. Por lo tanto:",
  "pln.s1.p4":
    "El momento estático de una superficie respecto de un eje baricéntrico es nulo.",
  "pln.s2.kicker":
    "02 — Baricentros",
  "pln.s2.title":
    "El baricentro",
  "pln.s2.p1":
    "El baricentro de una superficie es el punto cuyas coordenadas son los momentos estáticos divididos por el área. Coincide con el centro de gravedad (el punto de aplicación de la resultante de los pesos) solo cuando el cuerpo es homogéneo y de espesor constante, es decir, con masa por unidad de área uniforme. Para un sistema de masas se usan las mismas fórmulas con las masas en lugar de las áreas (como en el ejemplo de los tres pesos):",
  "pln.s2.e1":
    "{x}_g = Σ {A}_i·{x}_i / Σ {A}_i = {S}_y / {A}",
  "pln.s2.e2":
    "{y}_g = Σ {A}_i·{y}_i / Σ {A}_i = {S}_x / {A}",
  "pln.s2.p2":
    "Para una superficie continua las sumas pasan a integrales, {x}_g = ∫{x} {dA} / ∫{dA} e {y}_g = ∫{y} {dA} / ∫{dA}.",
  "pln.s2.ex.title":
    "Ejemplos resueltos del apunte",
  "pln.s2.ex1.t":
    "Rectángulo de 4 × 16 con esquinas en (6, 4) y (10, 20)",
  "pln.s2.ex1.r":
    "{A} = 64\n{S}_x = 4·(20² − 4²)/2 = 768\n{S}_y = 16·(10² − 6²)/2 = 512\n{y}_g = 768/64 = 12\n{x}_g = 512/64 = 8.",
  "pln.s2.ex2.t":
    "Tres masas: 300 kg en (30, 70), 800 kg en (80, 100), 1 000 kg en (60, 40)",
  "pln.s2.ex2.r":
    "{M} = 2 100 kg\n{S}_y = 133 000 kg·cm\n{S}_x = 141 000 kg·cm\n{x}_g = 63,33 cm\n{y}_g = 67,14 cm.",
  "pln.s2.ex3.t":
    "Chapa irregular dividida en tres rectángulos (26, 50 y 75 cm²)",
  "pln.s2.ex3.r":
    "{A} = 151 cm²\n{S}_y = 26·6,5 + 50·5 + 75·7,5 = 981,5\n{S}_x = 26·11 + 50·7,5 + 75·2,5 = 848,5\n{x}_g = 6,50 cm\n{y}_g = 5,62 cm.",
  "pln.s3.kicker":
    "03 — Superficies compuestas",
  "pln.s3.title":
    "Sumar y restar superficies",
  "pln.s3.p1":
    "Una figura irregular se divide en partes de área y baricentro conocidos. Una parte vacía cuenta con área negativa. La puerta con vacío rectangular del apunte da el mismo baricentro de las dos maneras:",
  "pln.s3.add":
    "Sumando las cuatro piezas llenas: {A} = 19 687,5 cm², {S}_x = 1 775 390,63, {S}_y = 2 589 843,75 cm³ → {y}_g = 90,18 cm, {x}_g = 131,55 cm.",
  "pln.s3.sub":
    "Restando el hueco a la puerta completa: (30 000·100 − 10 312,5·118,75) / 19 687,5 = 90,18 cm y (30 000·125 − 10 312,5·112,5) / 19 687,5 = 131,55 cm.",
  "pln.s4.kicker":
    "04 — Segundo orden",
  "pln.s4.title":
    "Momentos de inercia",
  "pln.s4.p1":
    "El momento centrífugo multiplica {dA} por las dos distancias; puede ser positivo, negativo o nulo. El momento de inercia multiplica {dA} por el cuadrado de la distancia a un eje, así que es siempre positivo. El polar usa la distancia a un punto. Todos están en longitud⁴ (cm⁴):",
  "pln.s4.e1":
    "{J}_xy = ∫ {x}·{y} {dA}",
  "pln.s4.e2":
    "{J}_x = ∫ {y}² {dA}        {J}_y = ∫ {x}² {dA}",
  "pln.s4.e3":
    "{J}_p = ∫ ρ² {dA} = {J}_x + {J}_y",
  "pln.s4.p2":
    "El radio de giro es la distancia i a la que habría que concentrar toda el área para obtener el mismo momento:",
  "pln.s4.e4":
    "{J} = {A}·i²        i = √({J}/{A})        i_p² = i_x² + i_y²",
  "pln.s4.p3":
    "Para un rectángulo b × h respecto de su eje horizontal baricéntrico, integrando {y}²·{b}·{dy} de −{h}/2 a +{h}/2:",
  "pln.s4.p4":
    "La posición importa. Un rectángulo de 8 × 16 cm (128 cm²) con el lado mayor paralelo a Y tiene {J}_x = 8·16³/12 = 2 730,67 cm⁴; girado 90° (16 de base, 8 de altura) tiene {J}_x = 16·8³/12 = 682,67 cm⁴: cuatro veces menos con el mismo material. Por eso el lado mayor va en la dirección de la flexión.",
  "pln.s4.p5":
    "Los momentos son aditivos: si A se divide en partes, {J} = {J}_1 + {J}_2 + …; y una parte hueca se resta, {J} = {J}_total − {J}′ − J″.",
  "pln.s5.kicker":
    "05 — Steiner",
  "pln.s5.title":
    "Teorema de Steiner (ejes paralelos)",
  "pln.s5.p1":
    "Enunciado: el momento de inercia de una superficie respecto a un eje cualquiera de su plano es igual al momento de inercia de la misma respecto a un eje baricéntrico paralelo al anterior, más el producto del área de la superficie por el cuadrado de la distancia que separa ambos ejes.",
  "pln.s5.p2":
    "Sean los ejes X, Y desplazados {a} y {b} de los baricéntricos, de modo que {x} = {a} + {x}_g e {y} = {b} + {y}_g. En {J}_xy = ∫xy {dA} el producto se expande en cuatro integrales; dos son momentos estáticos respecto de ejes baricéntricos, o sea nulos:",
  "pln.s5.e1":
    "{J}_xy = {J}_xgyg + {A}·a·{b}",
  "pln.s5.p3":
    "y para cada uno de los ejes:",
  "pln.s5.fig":
    "Ejes X, Y desplazados de los baricéntricos {X}_g, {Y}_g en b y a.",
  "pln.s5.use.title":
    "¿Para qué se usa? (pregunta de parcial)",
  "pln.s5.use.p1":
    "Las tablas y manuales dan los momentos de las figuras regulares respecto de sus ejes baricéntricos. El teorema de Steiner los traslada a cualquier otro eje paralelo, sin volver a integrar. Así se obtiene la inercia de una sección compuesta (cada parte respecto del eje común del conjunto) y la de un perfil armado o una sección cuyas partes no comparten baricentro.",
  "pln.s5.use.p2":
    "Como {A}·{d}² nunca es negativo, el momento de inercia respecto de un eje baricéntrico es el menor entre todos los ejes paralelos.",
  "pln.s5.calc.title":
    "Calculadora de Steiner: rectángulo",
  "pln.s5.calc.b":
    "b (cm)",
  "pln.s5.calc.h":
    "h (cm)",
  "pln.s5.calc.d":
    "d (cm)",
  "pln.s5.calc.hint":
    "d es la distancia del eje baricéntrico al eje paralelo. Con d = h/2 el eje es la base del rectángulo y J_x = b·h³/3.",
  "pln.s5.calc.jg":
    "J_xg",
  "pln.s5.calc.area":
    "A",
  "pln.s5.calc.ad2":
    "A·d²",
  "pln.s5.calc.j":
    "J_x",
  "pln.s6.kicker":
    "06 — Ejes rotados",
  "pln.s6.title":
    "Ejes girados un ángulo α",
  "pln.s6.p1":
    "Con ejes {X}′, {Y}′ girados α alrededor del mismo origen, {x}′ = {x}·cosα + {y}·senα e {y}′ = {y}·cosα − {x}·senα. Desarrollando {J}_x′ = ∫{y}′² {dA} y {J}_y′ = ∫{x}′² {dA}, y usando 2·senα·cosα = sen 2α:",
  "pln.s6.e1":
    "{J}_x′ = {J}_x·cos²α + {J}_y·sen²α − {J}_xy·sen 2α",
  "pln.s6.e2":
    "{J}_y′ = {J}_x·sen²α + {J}_y·cos²α + {J}_xy·sen 2α",
  "pln.s6.e3":
    "{J}_x′y′ = {J}_xy·cos 2α + ({J}_x − {J}_y)/2·sen 2α",
  "pln.s6.p2":
    "Sumando las dos primeras se ve que {J}_x + {J}_y no depende de α (es el momento polar).",
  "pln.s7.kicker":
    "07 — Ejes principales",
  "pln.s7.title":
    "Ejes y momentos principales",
  "pln.s7.p1":
    "Todo lo anterior depende de α. Los momentos de inercia alcanzan un máximo y un mínimo respecto de dos ejes perpendiculares entre sí, los ejes principales de inercia, y el momento centrífugo respecto de ellos es nulo; los momentos correspondientes son los momentos principales de inercia. El momento centrífugo, en cambio, puede anularse o ser negativo.",
  "pln.s7.p2":
    "Imponiendo dJ_y′/{d}α = 0 queda ({J}_y − {J}_x)·sen 2α_1 − 2·{J}_xy·cos 2α_1 = 0, de donde:",
  "pln.s7.e1":
    "tg 2α_1 = 2·{J}_xy / ({J}_y − {J}_x)",
  "pln.s7.p3":
    "Esta ecuación se cumple para dos valores de 2α_1 que difieren 180°, así que hay dos valores de α_1 que difieren 90°: los dos ejes principales.",
  "pln.s7.p4":
    "Si los dos momentos principales son distintos ese par es único; si son iguales (un círculo, un cuadrado) todo par ortogonal que pase por el baricentro es principal. El apunte llama primero “conjugados” a todos los pares de máximo y mínimo y luego “principales” al ortogonal; la definición de arriba es la que conviene retener.",
  "pln.s7.p5":
    "No está en el apunte, pero es consecuencia directa: {J}_1,2 = ({J}_x + {J}_y)/2 ± √((({J}_x − {J}_y)/2)² + {J}_xy²).",
  "pln.footer":
    "Transcripto del apunte “Momentos de superficies planas” de la cátedra. Los ejemplos se verifican en los tests.",

  "pnd.link":
    "Pandeo: carga de Euler y esbeltez",
  "pnd.title":
    "Pandeo (inestabilidad del equilibrio)",
  "pnd.lead":
    "Cuando una barra comprimida deja de ser segura por su tensión y pasa a serlo por su forma: equilibrio estable, indiferente e inestable, carga crítica de Euler, esbeltez y efecto de los vínculos. Según el apunte “Pandeo AMS” de la cátedra.",
  "pnd.s1.kicker":
    "01 — Equilibrio",
  "pnd.s1.title":
    "Equilibrio estable, indiferente e inestable",
  "pnd.s1.p1":
    "Una barra de eje recto sometida a compresión puede calcularse con σ = {F}/{A} ≤ σ_adm mientras sea corta: el apunte da la condición l < 30·{b}, con b el ancho mínimo de la sección. Si l > 30·{b} ya no alcanza con la verificación por tensión y hay que verificar el pandeo, porque la barra puede llegar a un equilibrio inestable, en el que la menor fuerza lateral causa la desviación respecto del eje y la rotura al deformarse, antes de llegar a la tensión σ_adm. Que ocurra o no depende de la carga {F} comparada con {F}_k (más abajo).",
  "pnd.s1.p2":
    "Para una pieza de sección A y longitud l dadas existe un valor de carga {F} = {F}_k, denominada carga crítica de pandeo, que corresponde a un estado de equilibrio indiferente. Cargada la pieza con F y aplicada una carga transversal H, pueden presentarse tres casos:",
  "pnd.s1.c1.t":
    "F < {F}_k: estable",
  "pnd.s1.c1.d":
    "Al cesar H, la barra vuelve a su posición recta.",
  "pnd.s1.c2.t":
    "{F} = {F}_k: indiferente",
  "pnd.s1.c2.d":
    "Al cesar H, la barra queda en la posición desviada.",
  "pnd.s1.c3.t":
    "F > {F}_k: inestable",
  "pnd.s1.c3.d":
    "Aunque cese H, la barra continúa deformándose hasta la rotura.",
  "pnd.s1.p3":
    "La misma clasificación (estable, indiferente, inestable) vale para cualquier equilibrio: tras una perturbación chica el cuerpo vuelve, se queda o se aleja.",
  "pnd.s2.kicker":
    "02 — Hipótesis",
  "pnd.s2.title":
    "Condiciones de la barra",
  "pnd.s2.h1":
    "Ambos extremos articulados, sin rozamiento, uno de ellos guiado según la dirección del eje de la barra.",
  "pnd.s2.h2":
    "La fuerza de compresión actúa exactamente en el eje de la barra.",
  "pnd.s2.h3":
    "El material de la barra es elástico y homogéneo ({E} constante).",
  "pnd.s2.h4":
    "Sobre la barra no actúan fuerzas laterales.",
  "pnd.s3.kicker":
    "03 — Euler",
  "pnd.s3.title":
    "Carga crítica y esbeltez",
  "pnd.s3.p1":
    "El valor de la fuerza con la cual se inicia el pandeo se denomina carga crítica o límite de pandeo. Con el momento {M} = {F}·s en una sección donde la barra se desvió s, la expresión de Euler es, válida solo para σ ≤ σ_EL (límite elástico):",
  "pnd.s3.p2":
    "{J}_min es el menor momento de inercia de la sección (la barra pandea alrededor del eje débil), c el coeficiente de empotramiento y l la longitud. Con {J}_min = i_min²·{A}, donde i = √({J}/{A}) es el radio de giro, y la esbeltez λ = {l}_0 / i_min, con la longitud equivalente {l}_0 = c·{l} (la distancia entre dos puntos de inflexión consecutivos de la barra deformada):",
  "pnd.s3.p3":
    "Dividiendo por el área se obtiene la tensión crítica. Su gráfico contra λ es una hipérbola, la hipérbola de Euler: cuanto más esbelta la barra, menor la tensión que puede soportar.",
  "pnd.s3.p4":
    "Para la barra articulada c = 1 y {l}_0 = {l}; la ménsula pandea sobre el doble de su longitud y la empotrada–empotrada sobre la mitad (sección siguiente).",
  "pnd.s3.fig":
    "Hipérbola de Euler σ_k(λ) para acero, {E} = 2 100 000 kg/cm²; solo vale la rama con σ_k por debajo del límite elástico.",
  "pnd.s3.fig.axis.x":
    "λ",
  "pnd.s3.fig.axis.y":
    "σ_k",
  "pnd.s4.kicker":
    "04 — Vínculos",
  "pnd.s4.title":
    "El coeficiente c",
  "pnd.s4.p1":
    "c = {l}_0 / l compara la longitud de pandeo con la longitud real. La ménsula empotrada-libre pandea sobre el doble de su longitud; la empotrada-empotrada, sobre la mitad:",
  "pnd.s4.fixedfree":
    "empotrada–libre",
  "pnd.s4.pinned":
    "articulada–articulada",
  "pnd.s4.fixedpinned":
    "empotrada–articulada",
  "pnd.s4.fixedfixed":
    "empotrada–empotrada",
  "pnd.s4.p2":
    "Como {F}_k es proporcional a 1/c², empotrar ambos extremos multiplica por 4 la carga crítica respecto de la barra articulada, y la ménsula la divide por 4.",
  "pnd.s5.kicker":
    "05 — Ejercicios resueltos",
  "pnd.s5.title":
    "Ejercicios del apunte",
  "pnd.s5.e1.t":
    "IPN 10, {h} = 7 m ({J}_y = 12,20 cm⁴)",
  "pnd.s5.e1.r":
    "Articulada (c = 1): {F}_k = π²·2 100 000·12,20 / 700² = 516 kg\nEmpotrada–empotrada (c = 0,5): {F}_k = 2 064 kg.",
  "pnd.s5.e2.t":
    "IPN 23, {h} = 7 m ({J}_y = 189 cm⁴)",
  "pnd.s5.e2.r":
    "Articulada: {F}_k = π²·2 100 000·189 / 700² = 7 994 kg\nEmpotrada–empotrada (c = 0,5): {F}_k = 31 978 kg.",
  "pnd.s5.e3.t":
    "Barra de 15 × 24 cm, 8 m de largo, articulada, con 350 t (σ_adm = 1 200 kg/cm²)",
  "pnd.s5.e3.r":
    "{A} = 360 cm², σ = 350 000/360 = 972,2 kg/cm² < 1 200: verifica por tensión\n{J}_min = 24·15³/12 = 6 750 cm⁴ y {F}_k = π²·2 100 000·6 750 / 800² = 218 596 kg < 350 000 kg: pandea\nLa carga “admisible por tensión”, 1 200·360 = 432 t, no es el límite real\nLa barra más larga que soporta 350 t es {l} = √(π²·{E}·{J}/{F}) = 632 cm.",
  "pnd.s5.e4.t":
    "Ménsula (c = 2) con 135 000 kg, con {J}_y = 14 435 cm⁴",
  "pnd.s5.e4.r":
    "{l}_max = √(π²·2 100 000·14 435 / (4·135 000)) = 744,34 cm = 7,44 m.",
  "pnd.s5.note":
    "Dos detalles del apunte manuscrito: el perfil del último ejercicio está escrito “IPB 60”, pero {J}_y = 14 435 cm⁴ es el de un IPB 700 (la tabla trae 14 440); y el resultado está escrito “7,44 cm” cuando es 7,44 m.",
  "pnd.calc.title":
    "Calculadora de Euler",
  "pnd.calc.E":
    "E (kg/cm²)",
  "pnd.calc.J":
    "J_min (cm⁴)",
  "pnd.calc.A":
    "A (cm²)",
  "pnd.calc.l":
    "l (cm)",
  "pnd.calc.c":
    "c",
  "pnd.calc.F":
    "F (kg)",
  "pnd.calc.Fk":
    "F_k",
  "pnd.calc.lambda":
    "λ",
  "pnd.calc.sk":
    "σ_k",
  "pnd.calc.state":
    "Equilibrio bajo F",
  "pnd.calc.stable":
    "estable",
  "pnd.calc.indifferent":
    "indiferente",
  "pnd.calc.unstable":
    "inestable: pandea",
  "pnd.calc.hint":
    "Euler vale solo mientras σ_k esté por debajo de la tensión del límite elástico; para barras más robustas la fórmula sobreestima F_k.",
  "pnd.footer":
    "Transcripto del apunte manuscrito “Pandeo AMS” de la cátedra; los números de los ejercicios se recalcularon y coinciden con el apunte.",
  "tns.link":
    "Estado de tensión: tensor y tensiones principales",
  "tns.title":
    "Estado de tensión en un punto",
  "tns.lead":
    "El tensor de tensiones, sus invariantes y clasificación, el vector tensión sobre cualquier plano, y las tensiones, direcciones y planos principales. El ejercicio resuelto es del profesor (“Estado de tensión EJ1”); las explicaciones que lo rodean son nuestras.",
  "tns.s1.kicker":
    "01 — El tensor",
  "tns.s1.title":
    "Escribir el tensor de tensiones",
  "tns.s1.p1":
    "El estado de tensión en un punto B es el conjunto de tensiones sobre tres planos perpendiculares que pasan por él. Cada plano aporta una tensión normal (σ_x, σ_y, σ_z) y dos tangenciales; por la reciprocidad de las tangenciales τ_xy = τ_yx, τ_yz = τ_zy y τ_xz = τ_zx, así que el tensor es simétrico y tiene seis componentes independientes:",
  "tns.s1.p2":
    "En el ejercicio (MPa): σ_x = −20, σ_y = 30, σ_z = 0, τ_xy = 10, τ_yz = 0 y τ_xz = 5. La tracción es positiva y la compresión negativa.",
  "tns.f1":
    "El estado de tensión en un punto: sobre cada una de las tres caras visibles, una tensión normal (roja) y dos de corte (verde), todas saliendo del centro de la cara, positivas según los ejes ({x} a la derecha, {y} hacia arriba, {z} hacia el observador). Los pares τ_xy = τ_yx, τ_yz = τ_zy, τ_xz = τ_zx son iguales.",
  "tns.f2":
    "Un plano por B visto de canto, con normal unitaria n: el vector tensión ρ se descompone en la tensión normal σ (según n) y la tangencial τ (en el plano), |ρ|² = σ² + τ².",
  "tns.f3":
    "Sobre los planos principales las tensiones de corte son nulas: quedan solo σ_1, σ_2 y σ_3, según las direcciones principales.",
  "tns.f4":
    "Los tres círculos de Mohr del ejercicio, a escala, a partir de sus tensiones principales (mitades superiores; no están en los apuntes). El mayor, entre σ_3 y σ_1, da τ_max = (σ_1 − σ_3)/2 ≈ 27,5 MPa.",
  "tns.s2.kicker":
    "02 — Invariantes",
  "tns.s2.title":
    "Invariantes y clasificación",
  "tns.s2.p1":
    "Los tres invariantes no cambian al rotar los ejes; además son las funciones simétricas de las tensiones principales:",
  "tns.s2.e1":
    "{I}_1 = σ_x + σ_y + σ_z = σ_1 + σ_2 + σ_3",
  "tns.s2.e2":
    "{I}_2 = (σ_x·σ_y − τ_xy²) + (σ_y·σ_z − τ_yz²) + (σ_x·σ_z − τ_xz²) = σ_1·σ_2 + σ_2·σ_3 + σ_1·σ_3",
  "tns.s2.e3":
    "{I}_3 = det {T} = σ_x·σ_y·σ_z + 2·τ_xy·τ_yz·τ_xz − (σ_x·τ_yz² + σ_y·τ_xz² + σ_z·τ_xy²) = σ_1·σ_2·σ_3",
  "tns.s2.p2":
    "Clasificación: si {I}_3 ≠ 0 el estado es triple o espacial (tres tensiones principales no nulas); si {I}_3 = 0 e {I}_2 ≠ 0 es doble o plano; si solo {I}_1 ≠ 0 es simple o uniaxial.",
  "tns.s2.p3":
    "En el ejercicio:\n{I}_1 = −20 + 30 + 0 = 10 MPa\n{I}_2 = (−600 − 100) + (0 − 0) + (0 − 25) = −725 MPa²\n{I}_3 = 0 + 0 − (0 + 30·25 + 0) = −750 MPa³\nComo {I}_3 ≠ 0 el estado en B es triple (espacial).",
  "tns.s3.kicker":
    "03 — Vector tensión",
  "tns.s3.title":
    "Tensión sobre un plano de normal n",
  "tns.s3.p1":
    "Para un plano por B de normal unitaria n = ({l}, m, n), el vector tensión ρ es el tensor aplicado a la normal. Su componente según n es la tensión normal σ, y lo que queda es la tangencial τ:",
  "tns.s3.e1":
    "ρ = {T} · n",
  "tns.s3.e2":
    "σ = (ρ · n) n",
  "tns.s3.e3":
    "τ = ρ − σ        |ρ|² = |σ|² + |τ|²",
  "tns.s3.p2":
    "En el ejercicio, con n = (0,5; 0,5; 0,7071):\nρ = (−1,4645; 20; 2,5) MPa, |ρ| = 20,21 MPa\nσ = (5,5178; 5,5178; 7,8032) MPa, |σ| = 11,04 MPa\nτ = (−6,9823; 14,4822; −5,3032) MPa, |τ| = 16,93 MPa.",
  "tns.s4.kicker":
    "04 — Tensiones principales",
  "tns.s4.title":
    "Tensiones, direcciones y planos principales",
  "tns.s4.p1":
    "Hay tres planos perpendiculares entre sí sobre los que la tensión tangencial es nula: los planos principales. La tensión normal sobre ellos es una tensión principal. Son las raíces de la ecuación característica:",
  "tns.s4.e1":
    "σ³ − {I}_1·σ² + {I}_2·σ − {I}_3 = 0",
  "tns.s4.p2":
    "Las raíces son reales porque el tensor es simétrico; ordenadas, σ_1 ≥ σ_2 ≥ σ_3. Para cada raíz la dirección principal n = ({l}, m, n) resuelve",
  "tns.s4.e2":
    "(σ_x − σ)·{l} + τ_yx·m + τ_zx·n = 0\nτ_xy·{l} + (σ_y − σ)·m + τ_zy·n = 0\nτ_xz·{l} + τ_yz·m + (σ_z − σ)·n = 0",
  "tns.s4.p3":
    "Las tres ecuaciones son dependientes, así que se fija una incógnita ({a} = 1) y se resuelven las otras dos; luego se normaliza el vector dividiendo por (a² + {b}² + c²)^½. El sentido de la dirección es arbitrario. El plano perpendicular a cada dirección es el plano principal correspondiente.",
  "tns.s4.p4":
    "En el ejercicio:\nσ_1 = 31,9542 MPa\nσ_2 = 1,02156 MPa\nσ_3 = −22,97576 MPa\nSu suma es {I}_1 = 10 y su producto es {I}_3 = −750, como debe ser.",
  "tns.s5.kicker":
    "05 — Las direcciones",
  "tns.s5.title":
    "Direcciones principales del ejercicio",
  "tns.s5.th.s":
    "Tensión principal",
  "tns.s5.th.sys":
    "Sistema resuelto ({a} = 1)",
  "tns.s5.th.n":
    "Dirección n",
  "tns.s5.r1":
    "σ_1 = 31,9542: −51,9542·a + 10·{b} + 5·c = 0, 10·a − 1,9542·{b} = 0 → {b} = 5,1172, c = 0,1565",
  "tns.s5.r2":
    "σ_2 = 1,02156: −21,02156·a + 10·{b} + 5·c = 0, 10·a + 28,97844·{b} = 0 → {b} = −0,3451, c = 4,8945",
  "tns.s5.r3":
    "σ_3 = −22,97576: 2,97576·a + 10·{b} + 5·c = 0, 10·a + 52,97576·{b} = 0 → {b} = −0,1888, c = −0,2176",
  "tns.s5.n1":
    "(0,1917 ; 0,981 ; 0,03)",
  "tns.s5.n2":
    "(0,1997 ; −0,0689 ; 0,97743)",
  "tns.s5.n3":
    "(0,961 ; −0,18139 ; −0,20912)",
  "tns.s5.p1":
    "Los tests de la app recalculan cada número del ejercicio a partir del tensor.",
  "tns.calc.title":
    "Calculadora",
  "tns.calc.n":
    "normal n (se normaliza)",
  "tns.calc.inv":
    "Invariantes",
  "tns.calc.kind":
    "Estado",
  "tns.calc.triple":
    "triple (espacial)",
  "tns.calc.double":
    "doble (plano)",
  "tns.calc.simple":
    "simple (uniaxial)",
  "tns.calc.null":
    "sin tensión",
  "tns.calc.plane":
    "Tensión sobre el plano",
  "tns.calc.rho":
    "ρ",
  "tns.calc.sigma":
    "σ (normal)",
  "tns.calc.tau":
    "τ (tangencial)",
  "tns.calc.princ":
    "Tensiones y direcciones principales",
  "tns.calc.any":
    "cualquier dirección (las tres tensiones principales son iguales)",
  "tns.calc.eigen":
    "no única: cualquier dirección perpendicular a la otra principal (tensión repetida)",
  "tns.footer":
    "El ejercicio resuelto es del profesor (“Estado de tensión EJ1”); el texto teórico que lo rodea se escribió para esta página.",

  "mat.link":
    "Propiedades de los materiales: ensayo de tracción y σ–ε",
  "mat.title":
    "Propiedades de los materiales",
  "mat.lead":
    "Fuerzas y tensiones, los estados de tensión, el ensayo de tracción y el diagrama σ–ε, los límites y propiedades de un material, los tipos de material y las ecuaciones de equivalencia. Según el apunte “Propiedades de los materiales” de la cátedra.",
  "mat.s1.kicker":
    "01 — Fuerzas",
  "mat.s1.title":
    "Fuerzas sobre un sólido",
  "mat.s1.p1":
    "Un sólido puede estar sometido a dos tipos de fuerzas. Las fuerzas de masa o de volumen actúan sobre cada partícula del cuerpo: con la densidad media γ = dm/dv, la fuerza sobre un elemento es {P}·dm = {P}·γ·dv, donde P es la fuerza unitaria. Pueden ser gravitacionales, de inercia o electromagnéticas.",
  "mat.s1.p2":
    "Las fuerzas de superficie actúan sobre la superficie del cuerpo, como fuerzas de contacto o de presión: {p}·{ds} = {F}, donde p es la fuerza por unidad de superficie (la presión).",
  "mat.s2.kicker":
    "02 — Tensión",
  "mat.s2.title":
    "Tensión y estado de tensión",
  "mat.s2.p1":
    "Las tensiones son las acciones mutuas entre las partículas de un cuerpo, causadas por las fuerzas exteriores. Una tensión es un esfuerzo unitario: una fuerza por unidad de superficie, en T/m², kg/cm² o kN/cm².",
  "mat.s2.p2":
    "Las acciones aplicadas sobre una parte de la estructura se transmiten como tensiones de punto a punto sobre toda la sección. Existen infinitos estados de tensión, uno por cada punto. Si se corta el cuerpo con un plano aparece una tensión —un vector— que depende de la ubicación y de la orientación del plano de corte:",
  "mat.s2.e1":
    "ρ = lím ΔP / ΔF   (ΔF → 0)",
  "mat.s2.p3":
    "ΔP es la parte de la reacción interna izquierda que actúa sobre el diferencial de superficie ΔF. El vector ρ no es libre: está asociado a un plano, y por un punto pasan infinitos planos, así que hay infinitos ρ. El conjunto de todos ellos es el estado de tensión en ese punto. Cada material tiene un estado de tensión máximo.",
  "mat.s2.p4":
    "La tensión ρ forma un ángulo con el plano, así que se descompone en una componente normal σ y una tangencial τ:",
  "mat.s2.e2":
    "σ = {dN}/{dS}        τ = {dQ}/{dS}        ρ = √(σ² + τ²)",
  "mat.s2.p5":
    "Tipos de estado de tensión, según cómo se comporta ρ al variar el plano:",
  "mat.s2.t1":
    "Triple o espacial: varían la intensidad, la dirección y el sentido, y ρ puede tener cualquier orientación en el espacio.",
  "mat.s2.t2":
    "Doble o plano: varían, pero ρ se mantiene paralela a un plano determinado.",
  "mat.s2.t3":
    "Simple o lineal: ρ se mantiene paralela a una dirección determinada.",
  "mat.s2.p6":
    "El tensor de tensiones, sus invariantes y las tensiones principales se resuelven en la página de estado de tensión en un punto.",
  "mat.s3.kicker":
    "03 — Ensayo de tracción",
  "mat.s3.title":
    "El ensayo de tracción",
  "mat.s3.p1":
    "Para conocer las características de un material hay que ensayarlo. La máquina de ensayo (eléctrica o hidráulica) tiene una base, un cabezal y dos o cuatro columnas mucho más rígidas que las probetas, para que se deforme la probeta y no la máquina, y un pistón central que aplica la carga, a tracción o a compresión. Los materiales dúctiles se ensayan a tracción; los que no soportan tracción, como el hormigón, a compresión.",
  "mat.s3.p2":
    "Para los metales se usa el ensayo de tracción simple: una probeta cilíndrica de dimensiones normalizadas se somete a un esfuerzo axil, lo que genera un estado de tensión simple. La carga se aplica en forma cuasi estática, o sea muy lentamente, mientras se mide el alargamiento. Con los pares de valores σ–ε se traza el diagrama tensión–deformación, desde el comienzo del ensayo hasta la rotura:",
  "mat.s3.e1":
    "σ = {F} / {A}_o        ε = Δl / {l}_o",
  "mat.s3.p3":
    "σ es la fuerza dividida por la sección original {A}_o, y ε es el alargamiento unitario, la relación entre el alargamiento Δl y la longitud inicial {l}_o. Se grafican sobre los ejes Y y X respectivamente.",
  "mat.s4.kicker":
    "04 — Deformación y límites",
  "mat.s4.title":
    "Deformaciones elásticas y plásticas; límites",
  "mat.s4.d1":
    "Deformación elástica: el cuerpo retorna a su forma original al cesar el esfuerzo.",
  "mat.s4.d2":
    "Deformación plástica: no retorna; el cuerpo queda deformado.",
  "mat.s4.l1":
    "Límite de proporcionalidad σ_P: la tensión hasta la cual el diagrama es una recta. Por encima, las deformaciones crecen más que la tensión.",
  "mat.s4.l2":
    "Límite de elasticidad σ_E: la tensión por encima de la cual las deformaciones pasan a ser permanentes.",
  "mat.s4.l3":
    "Límite de fluencia σ_Fl: donde el material se deforma sin aumento apreciable de la carga (el apunte distingue una tensión de fluencia superior y una inferior).",
  "mat.s4.l4":
    "Límite de rotura σ_Rot: la máxima tensión que puede resistir el material.",
  "mat.s4.p1":
    "Coeficiente de seguridad: la tensión de elasticidad dividida por un número ν da la tensión de trabajo o admisible:",
  "mat.s4.e1":
    "σ_adm = σ_E / ν        2 < ν < 4",
  "mat.s5.kicker":
    "05 — El diagrama",
  "mat.s5.title":
    "El diagrama σ–ε de un metal dúctil",
  "mat.s5.fig":
    "Diagrama tensión–deformación de un acero dúctil (esquemático): período elástico hasta σ_E (recta hasta σ_P), fluencia, y período anelástico hasta σ_Rot y la rotura.",
  "mat.s5.fig.sigma":
    "σ = {F}/{A}_o",
  "mat.s5.fig.eps":
    "ε = Δ{l}/{l}_o",
  "mat.s5.fig.p1":
    "elástico",
  "mat.s5.fig.p2":
    "fluencia",
  "mat.s5.fig.p3":
    "anelástico",
  "mat.s5.s1.t":
    "1 — Fase elástica (0 a σ_E)",
  "mat.s5.s1.d":
    "Una recta hasta σ_P y una curva hasta σ_E. En el tramo recto los alargamientos son proporcionales a las tensiones: ley de Hooke. En cualquier punto de la fase elástica, si se suprime la fuerza la pieza vuelve a su longitud original. Cuanto más rígido el material, más empinada la recta.",
  "mat.s5.s2.t":
    "2 — Fase plástica (σ_E a σ_Fl)",
  "mat.s5.s2.d":
    "Las deformaciones continúan pero son permanentes: suprimida la fuerza, la probeta queda deformada.",
  "mat.s5.s3.t":
    "3 — Fase de rotura",
  "mat.s5.s3.d":
    "A partir de σ_Fl las moléculas se movilizan sin aumento apreciable de la carga: el período de fluencia, un reacomodamiento, al que siguen la fase de carga máxima y la rotura. Las deformaciones se hacen visibles a simple vista, como alargamiento y como estricción (disminución del diámetro). Pasada la fluencia viene el período anelástico o de grandes deformaciones, en el que la tensión aumenta hasta el máximo σ_Rot, la tensión de rotura, a partir del cual disminuye hasta que la probeta se rompe con la deformación ε_R. La estricción reduce la sección, así que la tensión real {F}/{A}_real es mayor que la aparente.",
  "mat.s5.hooke":
    "En la primera fase se cumple la ley de Hooke: la tensión es proporcional a la deformación, con {E} = tg β el módulo de Young (la pendiente de la recta):",
  "mat.s6.kicker":
    "06 — Otras propiedades",
  "mat.s6.title":
    "Rigidez, ductilidad, resiliencia, tenacidad, dureza",
  "mat.s6.p1":
    "Rigidez: propiedad de oponerse a la deformación; aumenta al aumentar el módulo de Young E.",
  "mat.s6.p2":
    "Ductilidad: deformabilidad en el período plástico o anelástico.",
  "mat.s6.p3":
    "Resiliencia: capacidad de restituir la energía almacenada por deformación en el período elástico. Es el área bajo la curva en ese período; hasta σ_e es el triángulo:",
  "mat.s6.e1":
    "{U} = ½ · σ_e² / {E}",
  "mat.s6.p4":
    "Tenacidad: capacidad de absorber energía en el período anelástico o de grandes deformaciones; es el área bajo la curva hasta la rotura.",
  "mat.s6.p5":
    "Dureza: capacidad de resistir acciones mecánicas del tipo de punzonado, abrasión y corte.",
  "mat.s6.fig":
    "Resiliencia: el área bajo la parte elástica de la curva.",
  "mat.s7.kicker":
    "07 — Tipos de materiales",
  "mat.s7.title":
    "Materiales dúctiles, frágiles y plásticos",
  "mat.s7.m1.t":
    "Dúctiles",
  "mat.s7.m1.d":
    "Responden al diagrama de arriba y pasan por deformaciones importantes antes de la rotura, lo que permite prever la ruina de la estructura. Aceros, aluminio.",
  "mat.s7.m2.t":
    "Frágiles",
  "mat.s7.m2.d":
    "Sufren deformaciones menores antes de romperse: la tensión de proporcionalidad está muy cerca de la de rotura. Vidrio, hormigón simple, mármol.",
  "mat.s7.m3.t":
    "Plásticos",
  "mat.s7.m3.d":
    "Sufren grandes deformaciones para muy pequeños incrementos de carga, con poca elasticidad y grandes deformaciones permanentes. Algunos asfaltos, arcilla, lacre, y plásticos a determinadas temperaturas.",
  "mat.s8.kicker":
    "08 — Equivalencia",
  "mat.s8.title":
    "Ecuaciones de equivalencia",
  "mat.s8.p1":
    "Al reducir al baricentro G de una sección las fuerzas que actúan a un lado de ella se generan cuatro esfuerzos característicos: el normal N, el corte Q, el momento flexor {M}_F y el momento torsor {M}_T. Si existe uno solo la solicitación es simple; si hay varios, compuesta. En todos los casos el material es elástico, las tensiones están en el rango elástico y se cumple la ley de Hooke σ = {E}·ε.",
  "mat.s8.p2":
    "Los ejes: x es saliente de la sección, e {y} y {z} son las direcciones principales de inercia. {M}_T va según x, igual que la fuerza normal N ({N}_x). El corte Q está en el plano de la sección y se descompone en {Q}_y y {Q}_z; el momento flector actúa en general en un plano que no contiene a {y} ni a {z}, así que se descompone en {M}_Fy y {M}_Fz.",
  "mat.s8.p3":
    "Las tensiones son las que los producen: σ es normal a la sección y τ está contenida en su plano. Para cada elemento {dF} hay tres fuerzas elementales:",
  "mat.s8.e1":
    "sobre x: {dN} = σ·{dF}        sobre y: {dQ}_y = τ_xy·{dF}        sobre z: {dQ}_z = τ_xz·{dF}",
  "mat.s8.p4":
    "Integrando en toda la superficie F quedan las ecuaciones de equivalencia ({z} e {y} son las coordenadas del elemento de superficie):",
  "mat.s8.q1":
    "{N} = ∫ σ {dF}",
  "mat.s8.q2":
    "{Q}_y = ∫ τ_xy {dF}        {Q}_z = ∫ τ_xz {dF}",
  "mat.s8.q3":
    "{M}_T = ∫ (τ_xz·{y} − τ_xy·{z}) {dF}",
  "mat.s8.q4":
    "{M}_y = ∫ σ·{z} {dF}        {M}_z = ∫ σ·{y} {dF}",
  "mat.s8.note":
    "Dos detalles del apunte. El torsor está escrito con signo más, (τ_xy·{z} + τ_xz·{y}); con {y} y {z} las coordenadas de {dF}, el momento de las fuerzas de corte respecto de x es una diferencia. Y {M}_y y {M}_z están escritos con τ, pero son los momentos de las tensiones normales σ (los signos dependen de la convención de ejes).",
  "mat.footer":
    "Transcripto y ordenado del apunte “Propiedades de los materiales” de la cátedra; los diagramas se redibujaron.",
  "cas.title":
    "Programas para la Casio",
  "cas.lead":
    "Programas compatibles con calculadoras Casio fx-9860G, fx-9750GII y otros modelos de la misma familia que resuelven reacciones de vínculo, esfuerzos en barras, dimensionado y el corte de sección con sus diagramas de tensiones.",
  "cas.footer":
    "Los programas están en el repositorio casio-structural-programs. Sus números se verifican contra el solver de este sitio; las fotos los muestran corriendo en una fx-9860GIII.",
  "cas.s1.kicker":
    "Los programas",
  "cas.s1.title":
    "Los ocho programas",
  "cas.s1.intro":
    "Cada uno pide sus datos, imprime el resultado y, cuando ayuda, lo dibuja en la pantalla gráfica. Las unidades son las del curso: kg, m, kg·m y kg/cm².",
  "cas.th.name":
    "Programa",
  "cas.th.dl":
    "Descarga",
  "cas.dl.all":
    "Descargar todos (.zip)",
  "cas.th.does":
    "Qué hace",
  "cas.p.REACC":
    "Reacciones de un pórtico 3D isostático empotrado en A, a partir de sus cargas; el corte en la base.",
  "cas.p.SECCION":
    "El IPB más liviano para {N}, {M}_x y {M}_y dados, la cara, el eje neutro y el corte de sección dibujado con sus diagramas de tensiones.",
  "cas.p.VIGACAB":
    "Una viga sostenida por un cable vertical: tensión, área y diámetro del cable, el IPB más liviano y el diagrama de momentos.",
  "cas.p.TRACCION":
    "Una barra de reticulado a tracción: el área que necesita y el IPB más liviano.",
  "cas.p.PANDEO":
    "Una barra de reticulado a compresión: {I}_min de Euler, el IPB más liviano y un aviso si σ supera σ_adm.",
  "cas.p.RETIC":
    "Esfuerzos en las barras de un reticulado isostático, dibujado en la pantalla gráfica mientras lo cargás.",
  "cas.p.PERFILES":
    "Consulta de los IPN e IPB de la tabla del curso, o del más liviano que alcanza un valor pedido.",
  "cas.p.EXCENTR":
    "Una carga axial excéntrica sobre un IPN o IPB: σ en las cuatro esquinas, el eje neutro y {P}_máx.",
  "cas.s2.kicker":
    "Cómo se usan",
  "cas.s2.title":
    "Menús, datos y la cadena del examen",
  "cas.s2.menus":
    "Cada elección es un menú con flechas: ▲ ▼ mueven el > y EXE elige. Cada ítem termina con un número chico, y apretar esa tecla lo elige de una. EXIT o 0 salen.",
  "cas.s2.chain":
    "Una cadena típica: VIGACAB (la fuerza del cable), después RETIC (los esfuerzos en las barras con esa carga), después TRACCION o PANDEO (dimensionar cada barra); y REACC, después SECCION para una columna 3D.",
  "cas.s2.vars":
    "Los programas comparten las variables A a Z de la calculadora. Las listas 1 a 10 son borrador para todos menos REACC, que guarda sus cargas en las listas 11 a 21, así que correr otro programa no las borra.",
  "cas.s3.kicker":
    "SECCION",
  "cas.s3.title":
    "El corte de sección en la calculadora",
  "cas.s3.p1":
    "Se ingresan {N} (kg, positivo en tracción), {M}_x y {M}_y (kg·m) y σ_adm (0 significa 1400). Prueba los IPB 100 a 600 desde el más liviano y se queda con el primero cuyo |σ| máximo pasa. Después un menú muestra los datos, la cara, los dos diagramas de tensiones y el corte resultante.",
  "cas.s3.p2":
    "Dibuja según la cátedra de Estabilidad de UTN FRBA. En la cara 1 el eje **X** apunta a la izquierda y el **Y** hacia arriba; en la cara 2, **Y** apunta a la derecha y **X** hacia arriba. La cara la decide el momento mayor: |{M}_x| ≥ |{M}_y| da la cara 1. Las raíces del eje neutro se dan en los **X** e **Y** propios de la sección. La misma regla está en la guía del corte de sección.",
  "cas.s3.ex":
    "Las fotos son el ejemplo #11 del simulador 3D (una columna de 5 m empotrada en la base, q = 3 kN/m según +**X** y P = 2 kN según +**Y**) en kg, tomando 1 kN como 100 kg: {N} = 0, {M}_x = −3750 y {M}_y = 1000 kg·m, σ_adm = 1400 kg/cm². El programa elige el IPB 200 en la cara 1, con σ_máx = 1157.89 kg/cm².",
  "cas.s3.exlink":
    "Abrir el ejemplo #11",
  "cas.s3.guide":
    "Guía del corte de sección",
  "cas.s3.f1":
    "La cara con sus ejes, el eje neutro, la esquina crítica y σ en las cuatro esquinas.",
  "cas.s3.f2":
    "σ({M}_x) al costado de la sección: la compresión rayada, la tracción solo contorneada, los valores en los extremos.",
  "cas.s3.f3":
    "El corte resultante: el eje neutro, las dos paralelas por las esquinas extremas y las ordenadas, como en el paso 8 de la guía.",
  "cas.sx.kicker":
    "EXCENTR",
  "cas.sx.title":
    "Carga Excéntrica",
  "cas.sx.p1":
    "Se elige IPN o IPB, después el perfil con las flechas (arranca en el 300) y su cara. Pide la carga {P} (positiva en tracción), las excentricidades {e}_x (⟂ alma) y {e}_y (∥ alma) en cm, y σ_adm, en kN o en kg (0 toma 14 kN/cm² o 1600 kg/cm²). Muestra a qué se reduce la carga en el baricentro ({N} = {P}, {M}_x = {P}·{e}_y, {M}_y = {P}·{e}_x), σ en las cuatro esquinas, el eje neutro y la {P} máxima que admite el perfil, y lo dibuja.",
  "cas.sx.p2":
    "El ejemplo de la página de este sitio es el que viene por defecto: un IPN 300 con el eje fuerte según **X**, {P} = 76 kN de tracción, {e}_x = 10 cm, {e}_y = 20 cm y σ_adm = 14 kN/cm². Da {N} = 76 kN, {M}_x = 15.2 kN·m y {M}_y = 7.6 kN·m; σ_máx = 13.96 kN/cm² en la esquina (x = +6.25, y = +15 cm), el 99.7 % de σ_adm, y {P}_máx = 76.22 kN.",
  "cas.s4.kicker":
    "RETIC",
  "cas.s4.title":
    "Reticulado Interactivo",
  "cas.s4.p1":
    "La estructura aparece en la pantalla gráfica a medida que la ingresás: nudos, barras, apoyos y nudos cargados se eligen sobre el dibujo con las flechas. El resultado es una tabla con la fuerza de cada barra, con T para tracción y C para compresión, y una marca en las barras que hay que verificar.",
  "cas.s4.f1":
    "La estructura en la pantalla gráfica, con sus nudos numerados y un apoyo fijo.",
  "cas.s4.f2":
    "La fuerza en cada barra en kg, tracción (T) o compresión (C).",
  "cas.s5.kicker":
    "PERFILES",
  "cas.s5.title":
    "Tabla de Perfiles",
  "cas.s5.p1":
    "Se recorre la serie IPN o IPB, o se pide el perfil más liviano que alcanza una A, S o I requerida.",
  "cas.s5.link":
    "Buscador de perfiles web",
  "cas.s5.f1":
    "Un IPB 200: área, peso, Sx, Sy, Ix e Iy.",
  "cas.s6.kicker":
    "Instalación",
  "cas.s6.title":
    "Cómo bajarlos a la calculadora",
  "cas.s6.p1":
    "Bajá los archivos .g1m de la última release. En la fx-9860GIII, conectá la calculadora por USB en modo almacenamiento masivo y copialos en la carpeta @MainMem; en otros modelos, pasalos con el software FA-124 de Casio, como indica el manual de tu modelo. O escribí un listado a mano en el modo PRGM: el repositorio tiene cada uno como texto plano.",
  "cas.s6.release":
    "Última release en GitHub",
  "cas.s6.repo":
    "casio-structural-programs en GitHub",
  "cas.s6.note":
    "Los números se verifican contra el solver de este sitio en los tests del repositorio. Los dibujos están ubicados para la pantalla de texto de 21 por 7 de la calculadora, así que otro modelo puede necesitar ajustes.",
  "rs.link":
    "Resumen del curso",
  "rs.title":
    "Resumen del curso",
  "rs.lead":
    "Una hoja para estudiar: las fórmulas de cada guía con sus unidades y para qué se usan, y las cinco preguntas de teoría con una respuesta modelo (el mismo texto y la misma figura del glosario). Cada fila y cada pregunta enlazan a su guía y a sus definiciones.",
  "rs.footer":
    "Resumen de las guías de este sitio; las fórmulas son las de los apuntes del curso (kg y cm).",
  "rs.print":
    "Imprimir",
  "rs.s1.kicker":
    "Fórmulas",
  "rs.s1.title":
    "Todo en una tabla",
  "rs.s1.units":
    "Unidades: kg y cm. J en cm⁴, W en cm³, σ y τ en kg/cm². J es ∫{y}²{dA}, por eso es longitud⁴.",
  "rs.th.topic":
    "Tema",
  "rs.th.formula":
    "Fórmula",
  "rs.th.use":
    "Se usa para",
  "rs.t.axil":
    "Axil",
  "rs.u.axil":
    "Tensión y alargamiento de una barra",
  "rs.t.hooke":
    "Hooke",
  "rs.u.hooke":
    "Zona elástica del ensayo; {E} = tg β",
  "rs.t.safety":
    "Coeficiente de seguridad",
  "rs.u.safety":
    "Tensión admisible, 2 < ν < 4",
  "rs.t.torsion":
    "Torsión (circular)",
  "rs.u.torsion":
    "Ejes: tensión, ángulo de giro, dimensionado",
  "rs.t.flexion":
    "Flexión",
  "rs.u.flexion":
    "Verificar y dimensionar vigas; {W} = {J}/{y}_max",
  "rs.t.shear":
    "Corte en flexión",
  "rs.u.shear":
    "Tensión de corte en cada fibra; {S} = momento estático del área de un lado",
  "rs.t.flecha":
    "Flecha",
  "rs.u.flecha":
    "Curvatura de la elástica; 5/384 apoyada + uniforme, 1/48 carga central, 1/3 ménsula + carga en el extremo, 1/8 ménsula + uniforme; en una ménsula, f = ∫M·x dx/(E·J) con x desde el extremo libre",
  "rs.t.pandeo":
    "Pandeo",
  "rs.u.pandeo":
    "Barras comprimidas esbeltas; c = 2, 1, 0,7, 0,5; λ = {l}_0/i, i = √({J}/{A}), σ_k = π²E/λ²",
  "rs.t.steiner":
    "Steiner",
  "rs.u.steiner":
    "Inercia respecto de un eje paralelo al baricéntrico",
  "rs.t.stress":
    "Estado de tensión",
  "rs.u.stress":
    "Tensión sobre un plano cualquiera; las principales son las raíces de σ³ − {I}_1σ² + {I}_2σ − {I}_3 = 0",
  "rs.s2.kicker":
    "Teoría",
  "rs.s2.title":
    "Las cinco preguntas del parcial",
  "rs.fig.stable":
    "Estable",
  "rs.fig.indiff":
    "Indiferente",
  "rs.fig.unstable":
    "Inestable",
  "def.link":
    "Definiciones: glosario de la materia",
  "def.title":
    "Definiciones",
  "def.lead":
    "Las definiciones de todas las guías juntas, agrupadas por tema: abrí las que necesites, o todas. La redacción está resumida pero conserva el sentido de los apuntes.",
  "def.footer":
    "Resumido de las guías de este sitio; cada grupo enlaza a la guía donde la definición se explica y se usa.",
  "def.go":
    "Ir a la guía →",
  "def.g.pln":
    "Superficies planas",
  "def.g.mat":
    "Propiedades de los materiales",
  "def.g.tns":
    "Estado de tensión",
  "def.g.axl":
    "Esfuerzo axil",
  "def.g.flx":
    "Flexión",
  "def.g.shr":
    "Corte en flexión",
  "def.g.tor":
    "Torsión",
  "def.g.fla":
    "Flecha",
  "def.g.pnd":
    "Pandeo",
  "def.t.estatico":
    "Momento estático",
  "def.d.estatico":
    "Producto del área de la superficie por la distancia de su baricentro a un eje: {S}_x = ∫ {y} {dA}. Se mide en cm³. Respecto de un eje baricéntrico vale cero.",
  "def.t.baricentro":
    "Baricentro",
  "def.d.baricentro":
    "Punto cuyas coordenadas son los momentos estáticos divididos por el área: {x}_g = {S}_y / {A}, {y}_g = {S}_x / {A}. Coincide con el centro de gravedad solo si el cuerpo es homogéneo y de espesor constante.",
  "def.t.inercia":
    "Momento de inercia",
  "def.d.inercia":
    "Integral de cada elemento de área por el cuadrado de su distancia a un eje: {J}_x = ∫ {y}² {dA}. Es siempre positivo y se mide en cm⁴.",
  "def.t.centrifugo":
    "Momento centrífugo",
  "def.d.centrifugo":
    "Integral de cada elemento de área por sus dos distancias a los ejes: {J}_xy = ∫ {x}·{y} {dA}. Puede ser positivo, negativo o nulo.",
  "def.t.polar":
    "Momento polar",
  "def.d.polar":
    "Integral de cada elemento de área por el cuadrado de su distancia a un punto: {J}_p = ∫ ρ² {dA} = {J}_x + {J}_y.",
  "def.t.giro":
    "Radio de giro",
  "def.d.giro":
    "Distancia {i} a la que habría que concentrar toda el área para obtener el mismo momento de inercia: {J} = {A}·{i}², o sea {i} = √({J}/{A}).",
  "def.t.steiner":
    "Teorema de Steiner (ejes paralelos)",
  "def.d.steiner":
    "El momento de inercia respecto de un eje cualquiera es el momento respecto del eje baricéntrico paralelo más el área por el cuadrado de la distancia entre los ejes: {J} = {J}_g + {A}·{d}². Por eso el momento baricéntrico es el menor de todos los ejes paralelos.",
  "def.t.ppales":
    "Ejes principales de inercia",
  "def.d.ppales":
    "Par de ejes perpendiculares respecto de los cuales el momento de inercia es máximo y mínimo; el momento centrífugo respecto de ellos es nulo. Si los dos momentos principales son iguales (círculo, cuadrado), todo par ortogonal por el baricentro es principal.",
  "def.t.mppales":
    "Momentos principales de inercia",
  "def.d.mppales":
    "Los momentos de inercia máximo y mínimo, calculados respecto de los ejes principales.",
  "def.t.fvol":
    "Fuerzas de volumen (de masa)",
  "def.d.fvol":
    "Actúan sobre cada partícula del cuerpo. Pueden ser gravitacionales, de inercia o electromagnéticas.",
  "def.t.fsup":
    "Fuerzas de superficie",
  "def.d.fsup":
    "Actúan sobre la superficie del cuerpo, como fuerzas de contacto o de presión. La presión {p} es la fuerza por unidad de superficie.",
  "def.t.tension":
    "Tensión",
  "def.d.tension":
    "Esfuerzo unitario: fuerza por unidad de superficie, en kg/cm², kN/cm² o T/m². Son las acciones mutuas entre las partículas del cuerpo, causadas por las fuerzas exteriores.",
  "def.t.estado":
    "Estado de tensión",
  "def.d.estado":
    "Conjunto de las tensiones ρ sobre los infinitos planos que pasan por un punto. Es triple o espacial si ρ tiene cualquier orientación, doble o plano si ρ se mantiene paralela a un plano, y simple o lineal si se mantiene paralela a una dirección.",
  "def.t.defesp":
    "Deformación específica",
  "def.d.defesp":
    "Alargamiento unitario: el alargamiento dividido por la longitud inicial, ε = Δ{l} / {l}. No tiene unidades.",
  "def.t.defelas":
    "Deformación elástica y plástica",
  "def.d.defelas":
    "Elástica: el cuerpo vuelve a su forma original al cesar el esfuerzo. Plástica: no vuelve, y queda deformado.",
  "def.t.hooke":
    "Ley de Hooke",
  "def.d.hooke":
    "En el tramo recto del diagrama tensión–deformación las tensiones son proporcionales a las deformaciones: σ = {E}·ε. El módulo de Young {E} es la pendiente de la recta.",
  "def.t.sp":
    "Límite de proporcionalidad σ_P",
  "def.d.sp":
    "Tensión hasta la cual el diagrama tensión–deformación es una recta. Por encima, las deformaciones crecen más que la tensión.",
  "def.t.se":
    "Límite de elasticidad σ_E",
  "def.d.se":
    "Tensión por encima de la cual las deformaciones pasan a ser permanentes.",
  "def.t.sfl":
    "Límite de fluencia σ_Fl",
  "def.d.sfl":
    "Tensión a la que el material se deforma sin aumento apreciable de la carga.",
  "def.t.srot":
    "Límite de rotura σ_Rot",
  "def.d.srot":
    "Máxima tensión que puede resistir el material.",
  "def.t.seguridad":
    "Coeficiente de seguridad",
  "def.d.seguridad":
    "Número ν (de 2 a 4 en el apunte) por el que se divide la tensión de elasticidad para obtener la tensión admisible: σ_adm = σ_E / ν.",
  "def.t.rigidez":
    "Rigidez",
  "def.d.rigidez":
    "Propiedad de oponerse a la deformación; aumenta con el módulo de Young {E}.",
  "def.t.ductilidad":
    "Ductilidad",
  "def.d.ductilidad":
    "Deformabilidad en el período plástico o anelástico.",
  "def.t.resiliencia":
    "Resiliencia",
  "def.d.resiliencia":
    "Capacidad de restituir la energía almacenada por deformación en el período elástico. Es el área bajo la curva tensión–deformación en ese período: hasta σ_e vale {U} = ½·σ_e² / {E}.",
  "def.t.tenacidad":
    "Tenacidad",
  "def.d.tenacidad":
    "Capacidad de absorber energía en el período anelástico o de grandes deformaciones. Es el área bajo la curva tensión–deformación hasta la rotura.",
  "def.t.dureza":
    "Dureza",
  "def.d.dureza":
    "Capacidad de resistir acciones mecánicas como el punzonado, la abrasión y el corte.",
  "def.t.tipos":
    "Material dúctil, frágil y plástico",
  "def.d.tipos":
    "Dúctil: tiene grandes deformaciones antes de romperse, lo que permite prever la ruina (aceros, aluminio). Frágil: se deforma poco antes de romperse, con σ_P muy cerca de σ_Rot (vidrio, hormigón simple, mármol). Plástico: grandes deformaciones para incrementos muy pequeños de carga, con poca elasticidad (algunos asfaltos, arcilla).",
  "def.t.tensor":
    "Tensor de tensiones",
  "def.d.tensor":
    "Conjunto de las tensiones sobre tres planos perpendiculares por un punto: cada plano aporta una tensión normal y dos tangenciales. Es simétrico (τ_xy = τ_yx, …) y tiene seis componentes independientes.",
  "def.t.vector":
    "Vector tensión",
  "def.d.vector":
    "ρ = {T}·{n}: el tensor aplicado a la normal {n} del plano. Su componente según {n} es la tensión normal σ y lo que queda es la tangencial τ, con |ρ|² = σ² + τ².",
  "def.t.invariantes":
    "Invariantes",
  "def.d.invariantes":
    "{I}_1, {I}_2 e {I}_3: combinaciones de las componentes del tensor que no cambian al rotar los ejes. Son las funciones simétricas de las tensiones principales.",
  "def.t.tppales":
    "Tensiones y planos principales",
  "def.d.tppales":
    "Los planos principales son los tres planos perpendiculares sobre los que la tensión tangencial es nula; la tensión normal sobre ellos es una tensión principal. Son las raíces de σ³ − {I}_1·σ² + {I}_2·σ − {I}_3 = 0.",
  "def.t.clasif":
    "Clasificación del estado",
  "def.d.clasif":
    "Triple o espacial si {I}_3 ≠ 0; doble o plano si {I}_3 = 0 e {I}_2 ≠ 0; simple o uniaxial si solo {I}_1 ≠ 0.",
  "def.t.fsimple":
    "Flexión simple y flexión pura",
  "def.f.fsimple":
    "Un tramo de viga entre dos secciones: las fuerzas de cada lado se reducen, en el baricentro, a un par flector. En flexión pura es el mismo M en las dos caras (igual y opuesto); en flexión y corte hay además el esfuerzo de corte Q, y el momento cambia a lo largo del tramo (M en una cara, M + dM en la otra, dM = Q·dx).",
  "def.fig.nonuniform":
    "σ no uniforme",
  "def.fig.pure":
    "Flexión pura",
  "def.fig.shear":
    "Flexión y corte",
  "def.f.hooke":
    "Zona de Hooke: la recta del diagrama tensión–deformación, de pendiente E = tg β.",
  "def.f.rigidez":
    "Cuanto más empinada la recta (mayor E), más rígido el material.",
  "def.f.sp":
    "σ_P: donde termina la recta del diagrama.",
  "def.f.se":
    "σ_E: el final del período elástico. La recta verde, hasta σ_P, es la parte proporcional (Hooke); entre σ_P y σ_E la curva se separa de ella: se pierde la proporcionalidad aunque la deformación todavía se recupera.",
  "def.f.sfl":
    "σ_Fl: el tramo de fluencia, donde la deformación crece sin aumento apreciable de la carga.",
  "def.f.srot":
    "σ_Rot: la máxima tensión de la curva.",
  "def.f.seguridad":
    "La tensión admisible σ_adm = σ_E / ν queda por debajo de σ_E y también de σ_P (acá ν = 2): la estructura trabaja en la parte recta y proporcional del diagrama, donde vale Hooke.",
  "def.f.defelas":
    "En la zona elástica la deformación se recupera; en la plástica, al descargar siguiendo una paralela a la recta queda una deformación permanente.",
  "def.f.ductilidad":
    "Ductilidad: el período plástico, desde el límite elástico σ_E hasta la rotura. La zona sombreada bajo la curva marca ese período; lo que mide la ductilidad es su ancho sobre el eje ε, la deformación que aguanta el material (no el área, que es la energía).",
  "def.f.resiliencia":
    "Resiliencia: el área bajo la curva en el período elástico, U = ½·σ_e² / E.",
  "def.f.tenacidad":
    "Tenacidad: el área bajo toda la curva, hasta la rotura.",
  "def.f.tipos":
    "Dúctil: mucha deformación antes de romper. Frágil: rompe con poca deformación, y σ_P está muy cerca de σ_Rot.",
  "def.fig.elastic":
    "elástica",
  "def.fig.plastic":
    "plástica",
  "def.fig.permanent":
    "deformación permanente",
  "def.fig.ductile":
    "Dúctil",
  "def.fig.brittle":
    "Frágil",
  "def.f.plano":
    "A la izquierda, la viga vista de costado: el plano de flexión (sombreado, el plano del dibujo) contiene el eje de la barra y la carga. A la derecha, la sección A–A: el plano de flexión, visto de canto, es la línea de fuerzas.",
  "def.f.normal":
    "Flexión normal (recta): la línea de fuerzas coincide con un eje principal de inercia de la sección. Flexión oblicua: forma un ángulo α con él.",
  "def.fig.plane":
    "Plano de flexión",
  "def.fig.forceline":
    "Línea de fuerzas",
  "def.fig.straight":
    "Flexión normal (recta)",
  "def.fig.oblique":
    "Flexión oblicua",
  "pnd.fig.back":
    "vuelve a la recta",
  "pnd.fig.stays":
    "queda desviada",
  "pnd.fig.grows":
    "sigue deformándose",
  "pnd.fig.axis":
    "eje de la barra",
  "pnd.fig.pinned":
    "articulada",
  "pnd.fig.guided":
    "guiada según el eje",
  "pnd.fig.nolateral":
    "sin fuerzas laterales",
  "def.f.equil":
    "La barra cargada con F y empujada por una carga lateral H: al cesar H vuelve a la recta (F < F_k), queda desviada (F = F_k) o sigue deformándose (F > F_k).",
  "def.f.fk":
    "F contra la deflexión lateral δ: la posición recta es estable por debajo de F_k e inestable por encima; en F_k la barra puede quedar en cualquier posición desviada.",
  "def.f.esbeltez":
    "Hipérbola de Euler: cuanto mayor es la esbeltez λ, menor es la tensión crítica σ_k.",
  "def.f.l0":
    "Los cuatro vínculos con la forma pandeada de la barra: l_0 = c·l es la distancia entre dos puntos de inflexión (c = 2, 1, 0,7 y 0,5).",
  "def.f.hipotesis":
    "La barra ideal de Euler: articulada en un extremo, guiada según el eje en el otro, con la fuerza de compresión exactamente en el eje y sin fuerzas laterales.",
  "def.f.en":
    "El eje neutro es la fibra que conserva su longitud al flexar la viga: por encima las fibras se acortan (compresión), por debajo se alargan (tracción), y sobre él σ es nula.",
  "def.fig.na":
    "E.N.",
  "def.fig.compression":
    "Compresión",
  "def.fig.tension":
    "Tracción",
  "def.fig.shortens":
    "se acorta",
  "def.fig.lengthens":
    "se alarga",
  "def.fig.planedraw":
    "(el plano del dibujo)",
  "def.fig.section":
    "Sección A–A",
  "def.f.estatico":
    "El momento estático suma cada elemento de área dA por su distancia y al eje: S_x = ∫ y dA.",
  "def.f.baricentro":
    "El baricentro G: sus coordenadas x_g e y_g son los momentos estáticos divididos por el área.",
  "def.f.inercia":
    "Cada elemento aporta dA·y²: uno lejos del eje pesa mucho más que uno cercano.",
  "def.f.centrifugo":
    "Cada elemento aporta dA·x·y, con sus dos distancias; según el cuadrante puede ser positivo o negativo.",
  "def.f.polar":
    "La distancia ρ al punto O cumple ρ² = x² + y², por eso J_p = J_x + J_y.",
  "def.f.giro":
    "Si toda el área A estuviera concentrada a la distancia i del eje daría el mismo momento: J = A·i².",
  "def.f.steiner":
    "Steiner: la inercia respecto del eje x, a distancia d del eje baricéntrico x_g, es J_x = J_g + A·d².",
  "def.f.ppales":
    "Los ejes principales 1 y 2 por el baricentro, perpendiculares y girados un ángulo α respecto de x, y: el momento centrífugo respecto de ellos es nulo.",
  "def.f.mppales":
    "Los momentos principales J_1 y J_2 son el máximo y el mínimo de los momentos de inercia respecto de ejes por el baricentro.",
  "def.fig.far":
    "lejos del eje: aporta mucho más",
  "def.fig.near":
    "cerca del eje: aporta poco",
  "def.fig.conc":
    "A concentrada",
  "def.f.htor":
    "Eje circular: τ crece linealmente con ρ, de 0 en el centro a τ_max en el borde.",
  "def.f.jour":
    "Sección rectangular: τ es parabólica, 0 en los bordes y τ_max = 3Q/(2A) en el eje neutro (E.N.). S es el área sombreada sobre la fibra estudiada y s su ancho.",
  "rs.th.see":
    "Guía y definiciones",
  "rs.guide":
    "Guía",
  "rs.s2.see":
    "Ver en el glosario →",
  "nav.tools":
    "Herramientas",
  "nav.study":
    "Estudio",
  "nav.exams":
    "Exámenes",
  "nav.contents": "Contenido",
  "home.title": "Sagitta",
  "home.intro":
    "Una plataforma de estudio para Estabilidad, UTN FRBA.",
  "home.r.sim":
    "Simuladores con Diagramas de Esfuerzos Característicos: Pórticos y Reticulados 2D (diagramas N, Q, M) y 3D (tensiones en una sección).",
  "home.r.guides":
    "Guías de estudio paso a paso, una por cada tema de la materia.",
  "home.r.exams":
    "Exámenes y quizzes de práctica, con corrección inmediata y respuestas justificadas.",
  "home.r.study":
    "Un resumen, un glosario y las preguntas de teoría de los exámenes.",
  "explore.title": "Todas las páginas",
  "explore.simulator": "Diagramas de Esfuerzos Característicos",
  "explore.guides.desc": "Guías de estudio paso a paso, una por tema de la materia.",
  "explore.exams.desc": "Exámenes y quizzes de práctica, con corrección inmediata y respuestas justificadas.",
  "explore.tools.desc": "Simuladores, tabla de perfiles y programas para la Casio.",
  "explore.study.desc": "Resumen, glosario y preguntas de teoría para el examen.",
  "def.f.cpuro":
    "Dos chapas unidas por un remache y estiradas por P: el remache se corta por el plano entre las chapas (Q = P) y la tensión se toma uniforme sobre su sección A, τ = Q / A.",
  "def.f.corte":
    "En el corte A–A, el resto de la viga empuja hacia abajo a la parte izquierda con una fuerza Q que equilibra la reacción R; sobre la parte derecha, la misma Q actúa hacia arriba (igual y opuesta).",
  "def.f.cauchy":
    "Cauchy: sobre dos planos perpendiculares las tensiones de corte τ_xy y τ_yx son iguales; las dos flechas van hacia la arista común (acá la de arriba a la derecha) o las dos se alejan de ella.",
  "def.f.resbal":
    "Tablones apilados sin unión resbalan unos contra otros al flexar la viga (los extremos quedan escalonados); si están unidos, las tensiones de resbalamiento τ_L en los planos horizontales los mantienen juntos. Existen en todas las fibras.",
  "def.fig.rivet":
    "remache",
  "def.fig.shearplane":
    "plano de corte",
  "def.fig.areaA":
    "área A del remache",
  "def.fig.unbonded":
    "sin unión: resbalan",
  "def.fig.bonded":
    "unidos: τ_L los mantiene",
  "def.f.tensor":
    "El tensor: sobre cada una de las tres caras de un elemento en el punto hay una tensión normal (roja) y dos de corte (verde), todas saliendo del centro de la cara. Por la reciprocidad τ_xy = τ_yx, τ_yz = τ_zy y τ_xz = τ_zx, así que quedan seis componentes independientes.",
  "def.f.vector":
    "El vector tensión ρ sobre un plano de normal n: se descompone en la tensión normal σ (según n) y la tangencial τ (en el plano), |ρ|² = σ² + τ².",
  "def.f.invariantes":
    "Los invariantes no cambian al girar los ejes. En el círculo de Mohr de un estado plano se ve con I_1: al girar el diámetro de los ejes x, y a los x′, y′ su centro (σ_x + σ_y)/2 no se mueve, así que σ_x + σ_y = σ_x′ + σ_y′ (el radio tampoco).",
  "def.f.tppales":
    "Sobre los planos principales no hay tensión tangencial: quedan solo σ_1, σ_2 y σ_3, según las direcciones principales.",
  "def.f.clasif":
    "Según la cantidad de tensiones principales no nulas: triple (tres, I_3 ≠ 0), doble (dos, I_3 = 0 e I_2 ≠ 0, estado plano) y simple (una, solo I_1 ≠ 0, uniaxial).",
  "def.fig.axes":
    "ejes x, y",
  "def.fig.axesTurned":
    "ejes girados x′, y′",
  "def.fig.triple":
    "Triple (espacial)",
  "def.fig.double":
    "Doble (plano)",
  "def.fig.simple":
    "Simple (uniaxial)",
  "def.fig.onlyI1":
    "solo I_1 ≠ 0",
  "def.d.fsimple":
    "Flexión simple: las fuerzas a ambos lados de la sección se reducen, en su baricentro, a dos pares normales al plano de la sección, con o sin esfuerzo de corte. Sin corte se llama flexión pura; con corte, flexión y corte.",
  "def.t.plano":
    "Plano de flexión y línea de fuerzas",
  "def.d.plano":
    "El plano de flexión es el plano en el que actúan los pares flexores. La línea de fuerzas es la traza de ese plano con el plano de la sección.",
  "def.t.normal":
    "Flexión normal y oblicua",
  "def.d.normal":
    "Es normal (recta) si la línea de fuerzas coincide con un eje principal de inercia de la sección, y oblicua si forma un ángulo α con él.",
  "def.t.en":
    "Eje neutro (E.N.)",
  "def.d.en":
    "Fibra que no cambia de longitud al flexar y por lo tanto no tiene tensión (σ = 0). Es un eje baricéntrico de la sección.",
  "def.t.w":
    "Módulo resistente {W}",
  "def.d.w":
    "{W} = {J} / {v}, con {v} la distancia del eje neutro a la fibra más alejada. La tensión máxima es σ_max = {M} / {W}. Se mide en cm³.",
  "def.t.cpuro":
    "Corte puro",
  "def.d.cpuro":
    "Se da, exacta o aproximadamente, en la cizalladura y en remaches o tornillos que unen chapas: la tensión se toma uniforme en el área {A} que resiste, τ = {Q} / {A}.",
  "def.t.corte":
    "Esfuerzo de corte {Q}",
  "def.d.corte":
    "Proyección, perpendicular al eje de la barra, de la resultante de todas las fuerzas que actúan a la izquierda de la sección. A la derecha es igual y opuesta.",
  "def.t.cauchy":
    "Teorema de Cauchy",
  "def.d.cauchy":
    "En dos planos perpendiculares, las componentes de las tensiones tangenciales normales a la arista común son iguales, y las dos se acercan a la arista o las dos se alejan de ella: τ_xy = τ_yx.",
  "def.t.resbal":
    "Tensiones de resbalamiento",
  "def.d.resbal":
    "Tensiones tangenciales en planos horizontales de una viga con corte y momento: el corte en planos verticales implica corte en planos horizontales, y viceversa. Están presentes en todas las fibras.",
  "def.t.jour":
    "Fórmula de Jourawski–Colignon",
  "def.d.jour":
    "τ_m = {Q}·{S}_x / ({J}_x·{s}): valor medio de la tensión tangencial a lo largo de un corte de ancho {s}. {S}_x es el momento estático, respecto del eje neutro, de la parte de la sección a un lado del corte.",
  "def.t.tsimple":
    "Torsión simple y momento torsor",
  "def.d.tsimple":
    "Un sólido trabaja a torsión simple si las fuerzas de un lado de la sección se reducen a una única cupla situada en el plano de la sección. Su momento {M}_t es el momento torsor.",
  "def.t.htor":
    "Hipótesis de la torsión circular",
  "def.d.htor":
    "El eje geométrico sigue recto, las demás fibras longitudinales se transforman en hélices, y cada sección recta permanece plana y perpendicular al eje: solo gira en torno a su centro. Por eso τ es proporcional a la distancia ρ al centro, nula en el centro y máxima en el borde.",
  "def.t.g":
    "Módulo de elasticidad transversal {G}",
  "def.d.g":
    "Vincula la distorsión con la tensión tangencial (ley de Hooke al corte). Se mide en kg/cm² y {G} = 0,385·{E}, cerca de 0,4·{E} para el acero.",
  "def.t.unitario":
    "Ángulo unitario de torsión",
  "def.d.unitario":
    "φ/{l} = {M}_t / ({G}·{J}_0): ángulo de giro por unidad de longitud. El producto {G}·{J}_0 es el módulo de rigidez a la torsión.",
  "def.t.axil":
    "Tracción o compresión simple",
  "def.d.axil":
    "Una barra trabaja así cuando la carga se aplica en el baricentro y vale {N} en toda la sección, con {Q} = {M}_f = {M}_t = 0. La tensión es uniforme: σ = {N} / {A}.",
  "def.t.stvenant":
    "Principio de Saint-Venant",
  "def.d.stvenant":
    "Lejos de los extremos, la sección normal al eje se mantiene plana y paralela a sí misma luego de la deformación, por lo tanto no hay concentración de tensiones.",
  "def.f.stvenant":
    "Una barra traccionada por cargas aplicadas en un punto: cerca de cada extremo (a una distancia del orden del tamaño {h} de la sección) la tensión σ no es uniforme y tiene un pico bajo la carga; más lejos es uniforme, σ = {N} / {A}. Allí solo importa la resultante {N}, no cómo se aplicó la carga.",
  "def.t.equil":
    "Equilibrio estable, indiferente e inestable",
  "def.d.equil":
    "Con {F} < {F}_k, al cesar la carga transversal {H} la barra vuelve a su posición recta (estable). Con {F} = {F}_k queda en la posición desviada (indiferente). Con {F} > {F}_k sigue deformándose hasta la rotura (inestable).",
  "def.t.fk":
    "Carga crítica de pandeo {F}_k",
  "def.d.fk":
    "Valor de la fuerza con el que se inicia el pandeo; corresponde al equilibrio indiferente. Según Euler, {F}_k = π²·{E}·{J}_min / (c²·{l}²).",
  "def.t.esbeltez":
    "Esbeltez λ",
  "def.d.esbeltez":
    "λ = {l}_0 / {i}_min. Cuanto mayor es la esbeltez, menor es la tensión crítica σ_k = π²·{E} / λ² (hipérbola de Euler).",
  "def.t.l0":
    "Longitud equivalente y coeficiente {c}",
  "def.d.l0":
    "{l}_0 = {c}·{l} es la distancia entre dos puntos de inflexión consecutivos de la barra deformada. {c} vale 2, 1, 0,7 y 0,5 para ménsula, articulada, empotrada–articulada y empotrada–empotrada.",
  "def.t.hipotesis":
    "Hipótesis de Euler",
  "def.d.hipotesis":
    "Ambos extremos articulados, sin rozamiento, uno de ellos guiado según el eje de la barra; la fuerza de compresión actúa exactamente en el eje; el material es elástico y homogéneo ({E} constante); no actúan fuerzas laterales.",
  "def.t.curvatura":
    "Curvatura",
  "def.d.curvatura":
    "1/ρ = {M} / ({E}·{J}): inversa del radio de curvatura ρ del eje de la viga.",
  "def.t.flecha":
    "Flecha y línea elástica",
  "def.d.flecha":
    "La línea elástica es la forma que toma el eje de la viga al flexar. Integrar una vez su ecuación da la pendiente θ({z}) y dos veces, la flecha {y}({z}), el desplazamiento del eje.",
  "qt.link":
    "Preguntas de teoría con respuestas justificadas",
  "qt.title":
    "Preguntas de teoría",
  "qt.lead":
    "Preguntas de los modelos de parcial, con respuestas justificadas. Una por vez, a medida que aparecen.",
  "qt.footer":
    "La pregunta es del profesor; la explicación, la figura y el ejemplo son nuestros (el ejemplo está recalculado, no figura en los apuntes).",
  "qt.stmt.kicker":
    "Pregunta",
  "qt.stmt.title":
    "Momentos estáticos respecto de un eje baricéntrico",
  "qt.stmt.q":
    "¿Qué relación hay entre los momentos estáticos de las áreas {F}_1 y {F}_2 respecto del eje {y}_G que contiene al baricentro? ({F} es el área, como en el parcial. En la figura {F}_1 es un cuarto del rectángulo y {F}_2 el resto, o sea {F}_1 = {F}_2 / 3; el eje {y}_G pasa por el baricentro del rectángulo completo.)",
  "qt.ans.kicker":
    "Respuesta",
  "qt.ans.title":
    "Iguales en módulo y de signo contrario",
  "qt.ans.p1":
    "Los dos momentos estáticos son iguales en módulo y de signo contrario, por lo tanto su suma es cero:",
  "qt.ans.reason":
    "El porqué en una línea: {y}_G pasa por el baricentro de la figura completa, y el momento estático de la figura completa respecto de un eje baricéntrico es cero, entonces {S}({F}_1) + {S}({F}_2) = 0.",
  "qt.ans.p2":
    "Vale cualquiera sea la forma de dividir la figura en {F}_1 y {F}_2, y para cualquier eje que pase por el baricentro, {x}_G incluido.",
  "qt.ans.p3":
    "El parcial no da medidas y no hacen falta: pide una relación, no un número. El único dato que se usa es que {y}_G pasa por el baricentro. La proporción {F}_1 = {F}_2 / 3 se lee del dibujo; no es dato del problema, y la respuesta sería la misma para cualquier otra división. Los números de abajo solo lo ilustran.",
  "qt.why.kicker":
    "En general",
  "qt.why.title":
    "La deducción",
  "qt.why.p1":
    "El momento estático de un área respecto de un eje es {S} = ∫ {x} {dA}, con {x} medida desde ese eje. Respecto de un eje que pasa por el baricentro, la figura completa tiene {S} = 0: esa es la definición del baricentro ({x}_g = {S} / {A}).",
  "qt.why.p2":
    "La figura es {F}_1 más {F}_2 y un momento es una suma sobre el área, entonces {S}({F}_1) + {S}({F}_2) = {S} de la figura completa = 0.",
  "qt.why.p3":
    "Signos: el signo de cada momento lo da el lado del eje donde queda el baricentro de esa parte. El baricentro de {F}_1 queda a la izquierda de {y}_G ({x} < 0, momento negativo) y el de {F}_2 a la derecha ({x} > 0, momento positivo), así que se pueden compensar. ({y}_G puede atravesar una parte, como atraviesa a {F}_2 en la figura.)",
  "qt.why.p4":
    "Como área por distancia, {S} = {F}·{d}, con {d} la distancia del baricentro de cada parte al eje. Que los momentos sean iguales en módulo significa:",
  "qt.why.p5":
    "Las áreas en general no son iguales: la parte de menor área tiene su baricentro más lejos del eje. En la figura del parcial {F}_1 = {F}_2 / 3, entonces {d}_1 = 3·{d}_2.",
  "qt.ex.kicker":
    "Ejemplo",
  "qt.ex.title":
    "Un ejemplo que lo justifica",
  "qt.ex.p1":
    "Rectángulo de 10 cm × 4 cm. {F}_1 es su cuarto izquierdo (2,5 cm de ancho) y {F}_2 los 7,5 cm restantes. {y}_G es la vertical por el baricentro del rectángulo completo, a 5 cm de cada lado, así que atraviesa a {F}_2.",
  "qt.ex.r":
    "{F}_1 = 10 cm², {d}_1 = 3,75 cm → {S}_1 = −37,5 cm³\n{F}_2 = 30 cm² = 3·{F}_1, {d}_2 = 1,25 cm = {d}_1 / 3 → {S}_2 = +37,5 cm³\n{S}_1 + {S}_2 = 0",
  "qt.fig":
    "La figura del parcial: un rectángulo con {F}_1 (rayado /, su cuarto izquierdo) y {F}_2 (rayado \\, los otros tres cuartos), y el eje {y}_G por el baricentro G del rectángulo completo. {G}_1 y {G}_2 son los baricentros de las partes y {d}_1, {d}_2 sus distancias a {y}_G: {F}_1·{d}_1 = {F}_2·{d}_2 = 37,5 cm³.",
  "qt.defs":
    "Ver momento estático y baricentro en el glosario",
  "qt.exam.kicker":
    "Para el parcial",
  "qt.exam.title":
    "Cómo escribirlo",
  "qt.exam.p":
    "“Como {y}_G pasa por el baricentro, el momento estático de la figura completa respecto de ese eje es nulo. Por lo tanto los momentos estáticos de {F}_1 y {F}_2 son iguales en módulo y de signo contrario: {S}({F}_1) = −{S}({F}_2).”",
};

const translations: Record<Language, Record<TranslationKey, string>> = {
  en: EN,
  es: ES,
};

function detectBrowserLanguage(): Language {
  if (typeof navigator === "undefined") return "en";
  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

function readLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "es") return stored;
  return detectBrowserLanguage();
}

function writeLanguage(lang: Language) {
  localStorage.setItem(STORAGE_KEY, lang);
  window.dispatchEvent(new Event(STORE_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener(STORE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(STORE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

interface LanguageContextValue {
  language: Language;
  toggle: () => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // useSyncExternalStore handles the SSR/hydration split: the server snapshot
  // ("en") matches the static export HTML, and on the client React reads the
  // real value from localStorage/navigator synchronously during hydration —
  // before paint — with no hydration warning.
  const language = useSyncExternalStore<Language>(
    subscribe,
    readLanguage,
    () => "en",
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggle = useCallback(() => {
    writeLanguage(readLanguage() === "en" ? "es" : "en");
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => translations[language][key],
    [language],
  );

  return (
    <LanguageContext.Provider value={{ language, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

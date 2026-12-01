# PC-CRAFT · Learning Modules Curriculum & Lab Specification

> **Official Curriculum & Reference**: Complete 6-Module, 25-Lesson PC Hardware, Best Practices, and Troubleshooting Curriculum, plus Canonical Troubleshooting Lab Scenarios (#TS-001 to #TS-005), Three.js Simulation Integration, and Frontend Blueprint for **PC-CRAFT: Interactive 3D PC Building Simulation & Troubleshooting Platform**.

---

## 1. Curriculum Scope & Module Page Architecture

The PC-CRAFT core curriculum encompasses **6 foundational modules** totaling **25 full-length lessons**.

- **Modules 01–02**: Workshop safety, ESD protection, tools, and core PC hardware literacy.
- **Module 03**: Step-by-step mechanical assembly, directly paired with the **Assembly Lab** (`client/pages/simulation.html`).
- **Modules 04–05**: Firmware (UEFI/BIOS), operating system deployment, and local networking.
- **Module 06**: Preventive maintenance, diagnostic methodology, and hardware/OS fault isolation, which exclusively powers the **Troubleshooting Lab** (`client/pages/troubleshooting.html`) and its **5 canonical 3D scenarios (#TS-001 to #TS-005)**.

### Summary Table of Modules and Lesson Counts

| Module # | Module Title | Lesson Count | Practical Lab / Interactive Activity |
| :---: | :--- | :---: | :--- |
| **01** | Occupational Health & Safety (OHS) | **3 Lessons** | Virtual Safety Drill & ESD Checklist |
| **02** | Computer Hardware Basics | **4 Lessons** | 3D Component Identification |
| **03** | System Unit Assembly | **5 Lessons** | **Assembly Lab** (Interactive 3D Assembly) |
| **04** | BIOS & Operating Systems | **4 Lessons** | Virtual BIOS Configuration Simulator |
| **05** | Networking Fundamentals | **4 Lessons** | Virtual Cable Crimping & IP Configuration |
| **06** | **Maintenance & Diagnostics** | **5 Lessons** | **Troubleshooting Lab (5 Guided Scenarios: TS-001 to TS-005)** |
| **TOTAL** | **6 Modules** | **25 Lessons** | **5 Troubleshooting Lab Scenarios + Assembly Lab** |

---

## 2. Module 01: Occupational Health & Safety (OHS)

### Lesson 01.1 · Workplace Safety Regulations, Hazard Identification & 5S Principles
* **Module**: `Module 01 · Occupational Health & Safety`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Identify common PC workshop hazards and organize a safe, efficient workspace using the 5S methodology.

#### Why Workspace Safety Comes First
Before you ever touch a motherboard or open a PC case, your workspace determines whether a build goes smoothly or ends in a damaged part—or an injury. Computer repair involves electricity, sharp sheet-metal case edges, tiny screws that vanish in carpet, and heavy power supplies. Good technicians don't rely on luck; they build habits that eliminate hazards before work begins.

Before beginning, walk the path from the door to your bench. Look for a cable someone could trip over, a bag that blocks the aisle, and an overloaded work surface. A **hazard** is something that can cause harm. **Risk** is how likely that harm is and how serious it could be. A screwdriver in its tray is a low-risk tool. The same screwdriver balanced above an open case can fall onto the motherboard or hurt someone reaching below it. Move the object, then tell the instructor about hazards you cannot correct safely.

Workplace rules tell everyone how to control recurring risks. Find your workshop's emergency exit, first-aid supplies, and equipment isolation procedure before you start. Ask who can authorize a live diagnostic test. In this course, hands-on internal work starts with a desktop shut down and disconnected from AC power. A machine with a damaged power cord, wet case, smoke, or a burning smell is a stop-work situation. Keep people away, tell the instructor, and wait for the area or device to be made safe.

#### Common Workshop Hazards to Watch For
| Hazard Type | Real-World Example | How to Prevent It |
| :--- | :--- | :--- |
| **Electrical** | Opening a PC that still has an AC connection | Shut down, switch off the PSU if equipped, unplug AC and follow the service manual’s residual-power steps. Keep the PSU enclosure closed. |
| **Physical / Sharp Edges** | Slicing fingers on stamped metal inside budget PC cases or I/O shields | Keep a pair of work gloves nearby for rough chassis work, and never force your hand blindly into tight metal cutouts. |
| **Tripping & Clutter** | Loose power strips, tangled cables, or drinks on the workbench | Route cables away from walkways and enforce a strict **no liquids on the workbench** rule. |
| **Ergonomic** | Hunching over a low table for hours while routing cables | Work at waist-to-elbow height with bright overhead lighting so you aren't straining your neck or squinting at tiny header labels. |

**Walk through a RAM upgrade.** Save open work and use the operating system's shutdown command. Turn off the power supply with its rear switch if it has one, unplug the AC cord, and disconnect peripherals as the service manual directs. Check that the cord is physically separated. Some motherboards can still receive standby power when a computer looks off while plugged in. Follow the manual's residual-power procedure with the system unplugged. The power supply stays closed even after the cord is removed. Its internal capacitors can retain dangerous charge.

If the case is heavy, set it down with help before removing parts. Hold it by a solid frame or carry point with the panels secured. Put removed tempered glass flat on a clean padded surface away from the bench edge. A hard strike against a corner can shatter it. Set up lighting where you can read small labels without leaning on the open case. Use a suitable ESD work area once you have isolated the PC from power.

Picture a cup of water next to a power strip. Moving the cup before it spills removes the immediate hazard. Warning a classmate while leaving the cup in place depends on everyone remembering your warning. A visible rule helps, but the safer bench layout does the work each time. Handle a spill near energized gear by keeping clear and following the workshop's isolation procedure.

#### The 5S Principles for a PC Workbench
Originating in manufacturing, **5S** keeps your repair bench fast, clean, and mistake-free:
1. **Sort (Seiri)**: Keep only the tools and parts you need for the current PC on the desk. Put spare boxes and unrelated parts away.
2. **Set in Order (Seiton)**: Use a magnetic parts tray or labeled pill organizer for screws. Keep motherboard screws separate from case fan and SSD screws—mixing them up can strip threads or crack a board.
3. **Shine (Seiso)**: Wipe down your mat and sweep away stray copper wire clippings, zip-tie ends, and dust before opening a client's PC.
4. **Standardize (Seiketsu)**: Use the same setup each time. Clear the bench, isolate AC power, prepare the screw tray, and connect the ESD kit as instructed.
5. **Sustain (Shitsuke)**: Clean up and put tools back in their spots after every session so the bench is ready for the next build.

**Make 5S visible.** Imagine two students share one station. The first removes a side panel, a fan and an old SSD. Make three cells in the screw tray, label them for those three parts, and sketch the order of removal. The second student should be able to reassemble the PC using the labels and sketch. A single cup of mixed screws fails that handover even if the workbench looks tidy. A screw that starts crooked or stops after one turn may have the wrong thread. Back it out and compare it with the correct screw before continuing.

A useful standard checklist fits on a card. The start-of-job side might include a clear aisle, stable work surface, correct manual, power disconnected, and trays labeled. The end-of-job side might include checking for loose screws, returning tools, recording faults and leaving the bench clear. Keep a separate labeled area for failed or suspect parts so the next student does not accidentally install one.

**Practice at your station or on paper (about 3 minutes).** Draw the bench before and after a drive replacement. Mark where the case, screws, new drive, old drive, cables, and cleaning supplies go. Choose the first three actions when a peer leaves a cord across the walkway, an open drink by the case, and loose screws on the motherboard tray. Explain which 5S steps prevent each hazard next time. Try the self-check without reading the answers first.

#### Quick Self-Check
1. **True or False**: Flipping the power supply switch to `O` is enough; you can leave the power cord plugged into the wall while installing RAM.
   * **Answer**: **False.** Physically disconnect AC power and follow the service manual’s isolation instructions before working inside.
2. **Which 5S step** involves separating motherboard standoffs, M.2 screws, and case screws into a magnetic tray?
   * **Answer**: **Set in Order (Seiton).**

---

### Lesson 01.2 · Electrostatic Discharge (ESD) Prevention, Grounding Straps & Anti-Static Work Surfaces
* **Module**: `Module 01 · Occupational Health & Safety`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Explain how static electricity damages computer chips and apply proper ESD grounding techniques.

#### What is ESD? (The Invisible Chip Killer)
Have you ever walked across a carpet in socks and felt a tiny zap when touching a metal doorknob? That spark is **Electrostatic Discharge (ESD)**—a sudden transfer of static electricity between two objects.

A static discharge can damage a sensitive chip without a spark you can see or feel. Damage thresholds depend on the device and the type of discharge.

Static charge can build up when materials touch and separate. Sliding a board out of packaging, peeling tape, or moving a chair can change the charge on an object. The discharge happens when charge suddenly moves between objects at different electrical potentials. Think of two containers at different water levels connected by a tube. Water flows when there is a difference in level. The ESD workstation helps the technician and equipment stay at the same electrical potential so charge is less likely to jump through a sensitive part.

A chip contains microscopic pathways and insulating layers. A brief discharge can damage one pathway even when the rest of the chip still works. A part may fail immediately or become unreliable later. A PC that passes a quick boot test can therefore still have been mishandled. Use the same precautions for a new component, a part under diagnosis, and one you plan to reuse.

Ordinary electrical safety and ESD protection solve different problems. Disconnecting AC power protects people and equipment during service. Bonding the technician and chassis helps protect sensitive components from static discharge. An ESD wrist strap is not protection from electric shock and must never be worn for work on exposed energized circuits.

#### Best Practices for ESD Protection
1. **Work on the Right Surface**:
   - **Good**: A stable workbench with an approved ESD mat set up according to the kit instructions.
   - **Avoid**: Carpeted floors, fuzzy blankets, beds, or styrofoam—all of these generate massive static charges.
2. **Use an Anti-Static Wrist Strap**:
   - Wrap the strap snugly around your bare wrist so the metal plate touches your skin.
   - Connect the wired band and bonding lead as directed by the approved kit. When bonding to the chassis, use the specified bare-metal point.
3. **The "Touch Metal First" Habit**:
   - A quick touch of bare chassis metal can equalize charge for a moment. Use the wired workstation protection throughout board handling.
4. **Hold Components by the Edges**:
   - Hold RAM sticks, GPUs, and motherboards by their **plastic edges or heatsink shrouds**. Never touch gold contact pins or exposed solder joints—skin oils can also corrode contacts over time.
5. **Use Anti-Static Bags Properly**:
   - Put spare components inside ESD shielding packaging suitable for the part. Place exposed boards on the approved mat.

**Set up in the right order.**

1. Shut the PC down, disconnect AC, and follow the service manual's power isolation steps. Place the case in a stable position. Keep plastic packing foam and loose plastic film away from exposed parts.
2. Set up a wired wrist strap and ESD mat using the kit's approved common point. Follow the kit and workshop instructions for the grounding connection. When bonding to the chassis as directed, use bare metal. Paint and plastic prevent reliable electrical contact.
3. Put the band against bare skin and check that the contact stays firm when your wrist moves. If the workshop has a strap tester, use it before opening a component bag. A disconnected wire does not protect the part simply because the band is on your wrist.
4. Put one component at a time on the approved mat or keep it in suitable shielding packaging. Touch connectors by their housings. Hold boards by edges or safe hold points. Close or secure the bag before moving the part off the bench.
5. If you walk away, recheck the setup when you return. A clip can come loose or get moved onto a painted panel.

**Example.** You are moving a used DIMM from one PC to another. Get a shielding bag before opening the first PC. Once the machine is isolated and the ESD kit connected, release its latches, lift the DIMM straight out by its edges, and place it inside the bag. Label the bag with the source PC. At the second station, reconnect the kit and bond before opening it. This protects the part during the move as well as at each bench.

A bare wooden worktop or tile floor may reduce some static sources compared with carpet. Use an approved ESD surface for an exposed board. A quick touch of bare chassis metal can equalize charge at that moment. Movement afterward can build charge again, so keep the wired protection in use. Shielding bags protect appropriate parts when they are inside; use the mat as the work surface. [Dell service safety and bonding guidance](https://www.dell.com/support/manuals/en-lk/oth-3660-xe/prec_3660t_sm/safety-precautions?guid=guid-b2bdc209-9b5e-4a10-833a-57e533b39712&lang=en-us)

**Practice (about 3 minutes).** Draw a chassis, a mat, a strap, and a bag. Mark where you would clip the strap following your class's approved setup. Then look at three possible mistakes: the clip is on paint, the band is on a sleeve, and the DIMM is outside its bag during transport. Explain where the protection breaks down in each case and correct the drawing.

#### Quick Self-Check
1. **Why is ESD dangerous even when you don't feel a shock?**
   * **Answer**: Sensitive chips can be damaged by a discharge too small for you to notice.
2. **Where should you hold a stick of RAM when removing it?**
   * **Answer**: By its outer edges or heatspreader—never by the gold bottom pins.

---

### Lesson 01.3 · Safe Hand Tool Handling, Chemical Safety (Thermal Paste/IPA) & Emergency First Aid
* **Module**: `Module 01 · Occupational Health & Safety`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Select the right hand tools for PC assembly, handle cleaning chemicals safely, and respond to minor workshop emergencies.

#### Choosing and Using the Right Tools
A driver that fits lets you turn a fastener without damaging its head or slipping into nearby circuitry.
- **Phillips #2 screwdriver**: Fits many common case and board screws. A lightly magnetic tip can help hold a screw during placement.
- **Precision screwdriver**: Use the tip specified for a small screw. Many M.2 mounts use a small Phillips tip, and some use a tool-free latch.
- **Plastic Spudger / Pry Tool**: Safely pops open tight cable clips or laptop bezels without scratching metal or snapping plastic.
- **Never Use Power Drills**: Electric drills have too much torque; one slip can smash straight through a motherboard trace. Always turn PC screws by hand until snug, never over-tightened.

Look at the screw head before choosing a driver. Seat the tip fully and check for wobble. A tip that rocks in the head concentrates force on a small area and rounds the slot. Keep the driver aligned with the screw and support the case so it does not shift. On reassembly, start the screw with very light pressure by hand. If a screw enters at an angle, it may be cutting across the existing thread, a mistake called **cross-threading**. Stop, back out, and try the correct fastener. Tighten only as the part manufacturer directs.

A connector latch often has a specific place to press. Look up the release in the manual and make sure you can see it before using a tool. Hold the rigid plug body, press the latch, and ease the plug out in the correct direction. Pulling the wires can loosen them inside the connector even when the cable looks fine. A plastic tool can help on an approved clip. If you are unsure where to pry, ask before applying force.

#### Chemical & Compressed Air Safety
- **Isopropyl alcohol (IPA)**: Use it only where the manufacturer approves it. Apply a small amount to a lint-free wipe and wait for it to evaporate fully before restoring power.
- **Thermal Paste**: Most modern pastes (like Arctic MX-4/MX-6 or Noctua NT-H1) are non-conductive, but **liquid metal** pastes *are* electrically conductive and can short-circuit a board if spilled. Wash hands after applying paste and keep it away from eyes and food.
- **Compressed Air Cans**: Always hold the can **upright**. Tilting or shaking it sprays freezing liquid propellant onto components, which can cause condensation or frostbite on skin.

**Read the label before using a cleaning product.** The safety data sheet explains hazards, ventilation, personal protective equipment, storage, and first aid for that exact product. Isopropyl alcohol is flammable. Keep it away from flames, sparks, and hot surfaces. Dispense the small amount you need onto a lint-free wipe, cap the container, and keep liquids away from sockets and connectors. Clean only an isolated, cooled part as its manufacturer directs. Before restoring power, check that liquid has evaporated completely. Drying time depends on how much was used and whether liquid collected in a gap.

With an approved canned duster, follow its label and use short bursts. Keep the nozzle and spray away from faces, skin, and other people. Prevent an unplugged PC fan from spinning while cleaning it with air as the manufacturer's instructions allow. The jet can overspeed the fan and spread debris. Use eye protection and the workshop's approved cleaning area. A shop air hose and a canned electronics duster have different hazards and requirements. Use the equipment approved by your instructor.

A **thermal interface material** sits between the CPU heat spreader and cooler base. Conventional paste fills microscopic gaps. Read the exact product instructions, because some compounds conduct electricity and liquid metal also has material compatibility limits. For a class build, use the cooler's supplied paste or the instructor-approved product. Wipe a spill with power disconnected and ask for help if paste has entered a socket or connector.

#### Workshop Emergency First Aid
- **Small cuts**: Stop work and use the workshop’s first-aid procedure.
- **Electrical shock**: Stay clear while the person is in contact with electricity. Isolate power if safe and summon help.
- **Eye splashes**: Rinse immediately and get product-specific medical guidance.

During an incident, stop the activity, alert the instructor, and have someone fetch the first-aid kit or call for help as appropriate. Give the location, describe what happened and tell responders whether electricity or chemicals are involved. For a small cut, use clean hands or gloves and apply direct pressure with clean gauze if it is bleeding. Once bleeding stops, rinse a minor cut with clean water and cover it with a clean dressing. Get medical help for a deep wound or bleeding that does not stop.

For an electrical injury, cut power only if you can do so safely. Keep clear if the source is uncertain, wet, or unsafe to approach. Call local emergency services promptly for serious symptoms or an ongoing hazard. Once the scene is safe, follow dispatcher instructions and use CPR or an AED as trained. Electrical injuries can require medical assessment even when little damage is visible. [Mayo Clinic electrical shock first aid](https://www.mayoclinic.org/first-aid/first-aid-electrical-shock/basics/art-20056695)

For an eye splash, begin rinsing immediately with gently running room-temperature water. Rinse for at least 15–20 minutes, remove contact lenses if possible, and get advice from your local poison center or a medical professional. Have another person bring the product label or safety data sheet while rinsing continues. Seek urgent care for severe symptoms or trouble seeing. [Poison Control eye exposure guidance](https://www.poison.org/articles/help-for-poisons-splashed-in-the-eye)

**Practice (about 3 minutes).** For a cooler replacement, select a driver for each screw, locate your cleaning product's first-aid instructions, and explain when it is safe to restore power. Then rehearse what you would tell an instructor if a classmate splashed cleaner in their eye or received an electrical shock. Use the checklist on paper and leave emergency equipment ready for real use.

#### Quick Self-Check
1. **Why should you hold a compressed air duster upright?**
   * **Answer**: Tilting it sprays freezing liquid propellant instead of dry air, risking component condensation and skin frostbite.
2. **How do you choose a screwdriver for a tiny M.2 SSD screw?**
   * **Answer**: Check the fastener. A #1 or #0 Phillips tip may fit a small M.2 screw. Choose the tip that seats fully.

---

## 3. Module 02: Computer Hardware Basics

### Lesson 02.1 · System Architecture & The Information Processing Cycle
* **Module**: `Module 02 · Computer Hardware Basics`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Trace how data flows through a computer using the Input–Processing–Output–Storage cycle and identify the motherboard's role.

#### The 4-Step Information Processing Cycle
Every computer—from a $300 office desktop to a high-end gaming rig—runs on the same four-stage loop:

| Stage | What It Does | Everyday PC Hardware Examples |
| :--- | :--- | :--- |
| **1. Input** | Captures your commands and raw data | Keyboard, mouse, microphone, webcam, game controller |
| **2. Processing** | Executes calculations and instructions | **CPU** (general logic), **GPU** (graphics & parallel math), **RAM** (active workspace) |
| **3. Output** | Delivers results back to you | Monitor, speakers, headphones, printer |
| **4. Storage** | Saves data permanently when power is off | **NVMe SSD**, **SATA SSD**, **Hard Disk Drive (HDD)** |

**Follow one photo from start to finish.** You plug a camera into a USB port and select Import. The camera and your click supply input. The CPU runs the import program and tells the system where to get the photo data. The program uses RAM to hold the photo and related information while it works. A graphics processor helps draw the image for display. When the program writes a copy onto the SSD, the image can be found after a restart. If you then crop it, the new crop in memory and the previous file on the SSD may differ until you save or export.

The stages help you explain what happens. A computer can perform several of them at once. A microphone keeps supplying sound while a program draws a sound meter and writes a recording. A touchscreen combines an output display and an input sensor in the same physical device. Storage is also a source of input when an application opens a file. Classify a part based on **what role it is playing at the moment**.

Programs are stored as data too. When you launch an app, the operating system reads needed instructions and data into memory. The CPU executes instructions, changes data, and can ask other hardware to do work. RAM holds instructions and data close at hand. A GPU handles large groups of similar calculations in graphics and other suitable tasks. A simple text document uses graphics to draw letters even if the PC has no separate graphics card. In that case a compatible processor or system can provide integrated graphics.

**Find the boundary.** If you type a sentence and can see it on screen, those keystrokes reached the app and the display path produced output. You still need to check the document was saved in the folder you expected. Seeing it on screen is evidence of output, not proof of permanent storage. Some apps autosave. Learn where an app saves files before relying on that feature during a class demonstration.

#### The Motherboard: The Central Nervous System
None of those parts can talk to each other on their own. The **motherboard** is the large printed circuit board (PCB) that connects everything together using copper pathways called **buses**:
- **CPU Socket**: Holds the processor.
- **DIMM Slots**: Hold the RAM sticks right next to the CPU for ultra-fast access.
- **Chipset**: Helps route traffic for connections such as USB, SATA, and some PCIe slots. The exact routing is model-specific.
- **PCIe Expansion Slots**: High-speed lanes primarily used for dedicated graphics cards (x16 slot) and capture/network cards (x1/x4 slots).
- **VRM (Voltage Regulator Module)**: Supplies the lower, regulated voltages that the CPU needs.

**Read a motherboard diagram.** Start with the CPU socket in the center or upper half. Next find the adjacent RAM slots. Look for the main graphics slot, an M.2 storage connector, a SATA port, and the rear USB connectors. Follow the arrows in the board manual's block diagram, where available. A **bus** is a communication system with rules for sending information. A **lane** is a data path used by an interface such as PCIe. Some paths connect directly to the CPU. Others go through the chipset. The routing varies by platform.

A connector's shape tells you only part of the story. A PCIe slot may be physically long but wired for fewer lanes. A motherboard video jack is usable only when the system provides an appropriate graphics signal. A socket or slot is a place to connect a part. It cannot guarantee the part is supported by firmware or receives the bandwidth you expected. The motherboard manual settles those questions.

Power follows different paths from data. The **power supply unit (PSU)** provides regulated power to the board. A voltage regulator changes and stabilizes the power for a particular load such as the CPU. A SATA drive can receive power from the PSU and data from the motherboard along separate cables. If its data cable is disconnected, a powered drive can still fail to appear in setup. That distinction helps when narrowing down an unfamiliar fault.

**Practice (about 3 minutes).** Draw four boxes labeled input, processing, output and storage. Trace one of these tasks through the boxes: record a voice note, crop a photo, or load a saved game. Add the CPU, RAM, one connector, and the device that stores the result. Explain what would survive an unexpected shutdown and what evidence would show that output worked. Then choose a second task where one physical device plays more than one role.

#### Quick Self-Check
1. **Which component acts as the traffic controller for USB ports, SATA drives, and expansion slots on the motherboard?**
   * **Answer**: The **Chipset**.
2. **Where does a computer keep data permanently after you shut it down?**
   * **Answer**: **Storage** (SSD or HDD), not RAM.

---

### Lesson 02.2 · Central Processing Units (Architecture, Sockets, Cores, Threads & Heat Spreaders)
* **Module**: `Module 02 · Computer Hardware Basics`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Understand CPU cores, threads, clock speed, socket compatibility, and why thermal cooling is mandatory.

#### Cores, Threads, and Clock Speed (The Kitchen Analogy)
Imagine a restaurant kitchen:
- **Cores** are the **chefs**. A 6-core CPU has 6 independent chefs who can each cook a different dish (task) at the exact same time.
- **Threads** (via Hyper-Threading / SMT) let each chef **juggle two dishes at once**—while waiting for water to boil on dish A, they chop vegetables for dish B. A 6-core, 12-thread CPU handles 12 simultaneous task streams.
- **Clock Speed (GHz)** is how fast each chef chops. A 4.5 GHz CPU has a clock rate of 4.5 billion cycles per second.
- **Cache (L1/L2/L3)** is the **spice rack right beside the chef**—tiny, ultra-fast memory built directly onto the CPU so it doesn't have to walk over to RAM for frequently used data.

A **core** is a unit that executes instructions. A software **thread** is a sequence of work a program asks the operating system to schedule. Some cores can maintain more than one hardware thread at a time so idle parts of a core can do useful work for another thread. They still share that core's resources. Extra threads can help with rendering or compression, while a small task that uses one thread may gain little. A six-core CPU with support for twelve hardware threads still has six physical cores.

A **clock cycle** is a timing interval inside the processor. One instruction may take several cycles, and a core may finish multiple instructions in one cycle. GHz is useful for comparing operating speeds, particularly within the same CPU design, but tells you little by itself about different processors. Cooling, power settings, cache behavior, the workload and the CPU architecture all influence the result. **Architecture** means the design used to carry out the work, including how the CPU finds data and issues instructions.

Open a browser, start a video call, and export a photo. Some of this work can run side by side. The export may finish faster if the program can split it into pieces. A browser action might depend on one earlier result and therefore wait even when other cores are available. Cache helps when the same instructions or data are reused. The smallest levels are close to the cores. When the data is not there, the system may need to fetch it from RAM, which takes longer.

#### Sockets & Compatibility
A CPU only fits a matching motherboard socket:
- **LGA (Land Grid Array)** — Used by modern **Intel** (e.g., LGA 1700, LGA 1851) and **AMD AM5**. The delicate, spring-loaded gold pins live on the *motherboard*, while the bottom of the CPU has flat gold pads.
- **PGA (Pin Grid Array)** — Used by older **AMD AM4** processors. The delicate pins live on the *bottom of the CPU* itself.

> [!CAUTION]
> Never touch the pins inside an LGA motherboard socket! Even a single bent pin can prevent RAM channels from working or stop the PC from booting.

**Read the board support list before buying.** Write down the full motherboard model and hardware revision. Find its CPU support list, match the processor's exact model, and note the minimum firmware version. Then check whether the installed firmware meets that minimum. A compatible socket is a starting point. A board can share the same physical connector yet need different firmware or lack support for a particular processor. Ask about a supported update path before relying on a machine that cannot currently boot with the new CPU.

Check mechanical fit as well. The CPU cooler needs compatible mounting hardware and enough clearance near the case panel, memory, and other parts. A powerful CPU listed as supported still needs a cooler and power supply that meet the build's requirements. For a used board, inspect the socket with good light without touching contacts. Stop if you see a bent contact, contamination, or damaged retention hardware. A CPU that will not settle flat needs an alignment check before the clamp is closed.

#### Integrated Heat Spreader (IHS) & Cooling
Inside the CPU package is a tiny, fragile silicon die that generates intense heat in seconds. The shiny metal cap on top is the **Integrated Heat Spreader (IHS)**. Because neither the IHS nor a cooler's copper base is microscopically flat, **thermal paste** fills the microscopic air gaps so heat transfers efficiently into the cooler's heatsink and fans. Install the specified cooler before powering the PC. Protection behavior varies by model.

Heat moves from the chip to the heat spreader, through the thin paste layer, and into the cooler. A heatsink uses fins to spread the heat over more surface area. A fan moves air past the fins. In a liquid cooler a pump moves coolant to a radiator; radiator fans move heat from the radiator into the air. Both types still need a way for warm case air to leave.

Check the cooler's shipping film before installation. Follow its paste and mounting instructions, tighten evenly in the specified order, and connect the fan or pump to the intended header. A system can have a turning fan and still run hot if the cooler does not make good contact. **Thermal throttling** is when a CPU reduces performance to control temperature. Stop a test if temperatures rise unusually fast or a fan or pump that should be running is stalled. Firmware protection is a last safeguard.

**Practice (about 3 minutes).** Two processors advertise similar GHz values. One has four cores and eight threads, the other has eight cores and sixteen threads. Explain why the first might still complete a short single-thread task quickly and why the second might help with several jobs at once. Then list the socket, support-list, firmware, and cooler checks you would do before using either processor. Sketch one arrow for each step that moves heat from the CPU into room air.

#### Quick Self-Check
1. **In an LGA socket, where are the fragile pins located?**
   * **Answer**: On the **motherboard socket**, not on the CPU.
2. **Why do we apply thermal paste between the CPU and the cooler?**
   * **Answer**: To fill microscopic air gaps between the two metal surfaces and maximize heat transfer.

---

### Lesson 02.3 · Memory Subsystems (DDR4/DDR5 Form Factors, DIMM Channels & Memory Latency)
* **Module**: `Module 02 · Computer Hardware Basics`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Distinguish RAM from storage, compare DDR4 and DDR5, and configure dual-channel memory properly.

#### RAM vs. Storage: The Desk Analogy
- **Storage (SSD/HDD)** is your **filing cabinet**: huge capacity, keeps files safe when the power is off, but slower to open.
- **RAM (Random Access Memory)** is your **physical desk surface**: everything you are actively using right now (Windows, browser tabs, a game) is copied onto the desk so the CPU can grab it instantly. When you turn off the PC, the desk is cleared.

RAM is called **volatile** because it needs power to keep its contents. An SSD or hard drive can retain saved information when unplugged. When a program uses most of the available RAM, the operating system can move some data to an area of storage called a **page file** or **swap**. That helps programs keep running, but moving data back and forth is slower than using RAM. Frequent pauses while switching between many large apps can be a clue to check memory use. Check it in the system monitor instead of assuming that every slow PC needs more RAM.

Capacity answers two different questions. A 16 GB memory kit tells you how much working space the PC has. A 1 TB SSD tells you roughly how much saved data it can hold. Upgrading the SSD provides more file space and can speed up loading if the replacement is faster. Upgrading RAM helps workloads that are cramped for working space. Think about where the bottleneck occurs: can you not install a game, or does switching away from it make the system pause?

#### Form Factors & Generations (DDR4 vs. DDR5)
- **DIMM**: Full-size sticks for desktop PCs.
- **SO-DIMM**: Shorter sticks for laptops and mini-PCs.
- **DDR4 vs. DDR5**: Each generation has a **different electrical specifications and physical notch positions** along the bottom edge. You cannot plug DDR4 RAM into a DDR5 motherboard (or vice versa). Never force a stick that doesn't line up with the slot's key bump!

**Check the physical and electrical fit before ordering.** Match the board's memory generation, full-size or compact module format, and supported capacity. Full-size DDR4 and DDR5 desktop DIMMs both have 288 contacts, but the notch and electrical specifications differ. Counting contacts is a poor compatibility check. Some products with similar model names are sold as separate DDR4 and DDR5 boards. Read the full model printed on the board. Check the motherboard or PC vendor's tested memory list when choosing a kit and look up its supported speeds for your CPU and number of installed modules.

Keep the PC disconnected from AC while changing RAM and use the ESD setup from Module 01. Support the board as instructed, open the movable latch or latches, and check the off-center key before pressing evenly. Some slots have a fixed end. A latch that looks closed can still leave the module uneven. Compare both ends of the stick and follow your board manual's seating check. Keep fingers off the contacts.

#### Dual-Channel Mode (Why 2 Sticks Beat 1)
Many desktop boards have four RAM slots. Install a matched pair in the two sockets recommended by the motherboard manual. Using separate channels can increase bandwidth when the workload can use it.

**Work from the slot diagram.** Channel A and channel B are separate paths from the memory controller. Populating the recommended pair lets more data move in parallel when the workload can use it. In a typical four-slot desktop the manual may specify A2 and B2 for two modules. A different board can use a different layout. Check the labels on the board and choose the diagram for your exact number of modules. Putting both modules on the same channel may show the full capacity while reducing available bandwidth.

Use a matched kit for predictable speed and stability. Mixing modules can work in some systems, but the whole set may need a lower speed or different timings. Adding more sticks can also change which speeds are supported. First start at supported default settings, check that all expected memory is detected, then test the system before adjusting optional performance profiles.

#### Speed vs. Latency
RAM specs list two main numbers, such as `DDR5-6000 CL30`:
- **6000 MT/s**: How many million data transfers per second the memory can handle.
- **CL30 (CAS Latency)**: How many clock cycles it takes to respond to a request (lower is faster).

**Compare two labels.** MT/s describes the maximum transfer rate. The CAS latency number describes a waiting period counted in memory clock cycles for one part of a read. Comparing CL numbers across very different transfer rates without taking clock speed into account is misleading. As a rough calculation for double-data-rate memory, multiply CL by 2,000 and divide by MT/s to estimate this part of latency in nanoseconds. DDR5-6000 CL30 gives about 10 ns. DDR4-3200 CL16 also gives about 10 ns. That does not make them interchangeable or equally fast at transferring a lot of data. Total real-world memory delay includes other waiting periods.

**Practice (about 3 minutes).** Your lab board is a four-slot DDR5 model and the manual specifies A2/B2. You have a DDR4 desktop DIMM, a DDR5 laptop module, and a matched desktop DDR5 pair. Choose the right parts, draw where each goes, and explain why the other modules are unsuitable. Write a verification plan that checks capacity and stability after the first boot. Finally decide whether someone who has run out of space for photos is asking you for more RAM or storage.

#### Quick Self-Check
1. **How do you find the right two slots for a matched RAM kit?**
   * **Answer**: Check the board manual. A2 and B2 are common on four-slot desktop boards.
2. **Can you install DDR4 RAM into a DDR5 motherboard?**
   * **Answer**: **No.** The notch position and electrical specs are incompatible.

---

### Lesson 02.4 · Storage Technologies & Power Delivery
* **Module**: `Module 02 · Computer Hardware Basics`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Compare HDD, SATA SSD, and M.2 NVMe drives, and identify essential ATX power connectors.

#### Storage Technologies Compared
| Storage Type | How It Works | Typical Speed | Best Use Case |
| :--- | :--- | :--- | :--- |
| **3.5" / 2.5" HDD** | Spinning magnetic platters + moving read/write arm | ~100–200 MB/s | Economical bulk storage for large files or a separate backup copy |
| **2.5" SATA SSD** | Flash memory chips; uses SATA data + power cables | ~500–550 MB/s | Budget OS upgrades, secondary game library |
| **M.2 NVMe SSD** | Plugs directly into the motherboard via PCIe lanes (no cables!) | ~3,500–7,000+ MB/s | Primary OS drive, apps, and modern games |

These speeds are rough examples of **sequential throughput**, which measures reading or writing a large run of data. Results vary with the drive, connection, and workload. Startup and app launch also depend on reading many small files in scattered locations. A hard drive moves a physical head to each area of its spinning platters. Flash storage can retrieve scattered data without waiting for moving parts. That often makes an SSD feel much more responsive even when a large-file benchmark seems unrelated to what you do.

Learn to separate **shape**, **connection**, and **protocol**. M.2 describes a slot and board form factor. Drives shaped like M.2 sticks can use SATA or PCIe with the NVMe protocol. NVMe is a way for the computer to talk to flash storage over PCIe. Check the motherboard manual for which type a specific slot accepts, the supported lengths, and any shared resources. A slot that accepts a drive physically may not communicate with it. The 2280 size means about 22 mm wide and 80 mm long, useful when locating the correct screw or latch position.

**Choose storage for a job.** An office PC with a slow hard drive may benefit from a 2.5-inch SATA SSD if the machine has the right bay and cables. A new system that handles large video projects may use an NVMe SSD for active work and a second, separate backup destination. A drive that holds irreplaceable files is not a backup by itself. Keep an independent copy and check that you can restore it. Compare capacity, support and workload before choosing the biggest benchmark number.

#### Power Supply Unit (PSU) & Essential Connectors
Your **PSU** converts high-voltage wall AC power into clean, regulated **+12V, +5V, and +3.3V DC** power for your components. Look for **80 Plus** efficiency ratings (Bronze, Gold, Platinum) and enough wattage headroom (e.g., 550W–850W depending on GPU).

Every builder must recognize these four key power cables:
1. **24-Pin ATX Cable**: The largest cable; powers the motherboard, chipset, and PCIe slots.
2. **8-Pin (or 4+4 Pin) EPS CPU Cable**: Plugs into the **top-left** of the motherboard to power the CPU. *Do not confuse this with PCIe GPU cables—they are keyed differently!*
3. **6+2 Pin PCIe / 12VHPWR Cable**: Powers dedicated graphics cards.
4. **SATA Power Cable**: Flat L-shaped connector for 2.5" SSDs, 3.5" HDDs, and RGB/fan controllers.

> [!CAUTION]
> **Golden PSU Rule**: **NEVER** mix modular power cables from different PSU brands or even different models from the same brand! While the motherboard ends are standardized, the **PSU-side pinouts are not**—mixing cables can send 12V into a 5V or ground pin and instantly fry drives or the motherboard.

**Read what the PSU rating means.** Wattage is how much output power the PSU can supply under its rated conditions. Components draw the power they need. An efficiency mark describes how much wall energy is converted to usable power under specified loads. It does not tell you whether a particular PSU has the correct connectors or suits a graphics card's recommendation. Check the CPU and GPU requirements, the system's estimated load, and the manufacturer's cable guidance. Choose a model with the right connectors and adequate headroom instead of relying on a fixed wattage for every build.

**Trace each plug without connecting it.** Find the wide 24-pin lead and the smaller CPU lead labeled CPU or EPS. Find the graphics lead labeled PCIe or the specified high-power lead for your card. Finally identify the thin SATA power plugs. The motherboard and GPU cable ends can look similar at a glance. Check both the labels and the manual, support the connector housing, and stop if the latch or key does not line up. High-power GPU connectors need full seating and any cable-clearance requirements specified by the vendor. Do not add adapters or mix cables unless the manufacturer confirms that exact combination is supported. An old cable bag with no model label belongs with the unidentified parts.

A SATA SSD needs a data path to the motherboard and a separate power path from the PSU. If either is missing, the SSD can fail to appear in firmware. An M.2 drive gets power and data from its supported slot. Never open a PSU enclosure. Disconnect AC and follow the service manual before reseating a connection inside the PC.

**Practice (about 3 minutes).** Make a two-column cable map for a desktop with a motherboard, CPU, discrete GPU, SATA hard drive, and M.2 SSD. Write where power and data travel for each storage drive, then circle the plugs that look similar enough to be confused. Choose which manual resolves each uncertainty. Explain what you would check first if a 2.5-inch drive is plugged into the PSU but missing from firmware.

#### Quick Self-Check
1. **Which storage drive requires zero power or data cables because it plugs straight into the motherboard?**
   * **Answer**: An **M.2 NVMe (or M.2 SATA) SSD**.
2. **Why should you never reuse modular PSU cables from a different power supply brand?**
   * **Answer**: The PSU-side pinouts are not standardized and can short-circuit or destroy components.

---

## 4. Module 03: System Unit Assembly

### Lesson 03.1 · Chassis Preparation, I/O Shield Installation & Motherboard Standoff Positioning
* **Module**: `Module 03 · System Unit Assembly`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Prepare a PC case for assembly, install the I/O shield, and verify standoff placement to prevent short circuits.

#### Step 1: Open the Case & Plan Airflow
Remove the service panels according to the case manual and place screws in your magnetic tray. Plan your fan airflow before mounting parts:
- **Intake (Cool Air In)**: Front and bottom fans.
- **Exhaust (Hot Air Out)**: Rear and top fans.
- *Tip*: Fans usually blow air toward the side with the plastic **X-shaped support grille** (the back of the fan frame).

Start with a sketch. Draw the motherboard, graphics card, power supply, and main fans as they sit in the case. Mark which face has the connected rear ports and which face opens for service. Compare the case and motherboard manuals. Check the form factors they support, cooler height, and the space a graphics card needs including its power lead. A drive cage, thick radiator, or fan installed later can change the available clearance.

Isolate a previously used case from power before opening it. Support each panel as you undo its last screw. For a hinged panel, follow the hinge instructions and lift it away only when it is supported. Place tempered glass flat on padding away from tile, impacts and the bench edge. Check the empty case for spare screws, pieces of packing material, bent mounts, and sharp edges. Remove waste before the board arrives. Metal left underneath the board is much harder to spot after installation.

**Plan the air path.** Intake supplies room air, and exhaust carries warmed air out. Front-to-back airflow is a common starting layout. A compact case may prescribe a different route. Read airflow arrows on each fan or its documentation, since reverse-blade fans can behave differently from the usual grille rule. Pick filtered intake positions where available and leave room for the filters to be removed later. Plan a cable route that stays outside the fan blades. Avoid treating the number of fans as a substitute for a clear path.

#### Step 2: Install the I/O Shield (If Not Integrated)
Many modern motherboards have a built-in I/O shield. If yours came with a separate thin metal plate in the motherboard box:
1. Push it into the rectangular cutout at the back of the case **from the inside**, pressing all four corners until it snaps firmly into place.
2. Make sure any tiny metal grounding tabs don't bend *inside* the USB or Ethernet ports later when you install the board.

Rear I/O means **rear input/output ports**. The shield is the frame around ports such as USB, audio and Ethernet. First hold the shield beside the board and line up a recognizable group of ports with the matching holes. Then compare that orientation with the case opening. It is easier to identify an upside-down shield before snapping it into place. An integrated shield is already attached to the motherboard and uses the same opening without an extra plate.

Separate shields can have sharp spring tabs. Work slowly and use the workshop's appropriate cut protection for handling case metal. Look from both inside and outside after fitting. The shield should lie flat in the opening. Its tabs should contact the appropriate connector housings. A tab that enters a port can block a plug or damage the connector. If the board and shield do not meet squarely, stop and correct the orientation before mounting screws pull the board out of position.

#### Step 3: Check Motherboard Standoffs (Crucial!)
**Standoffs** are small brass or black hex pillars screwed into the case tray. They lift the motherboard off the bare metal wall so solder points on the back don't touch the case.
- Match the standoff pattern to your motherboard form factor (**ATX**, **Micro-ATX**, or **Mini-ITX**).
- **Remove any extra standoff** that doesn't line up with a mounting hole on your motherboard! Leaving an unused standoff pressing against the back of the PCB can cause a **dead short** when you power on.

**Count and compare.** The board's mounting holes usually have a clear ring and match the pattern in the case instructions. A case tray may have markings for several board sizes. Find the marks for the board you are using and compare with the physical board. Start from one fixed corner, move row by row, and mark every location on a sketch. Check both directions. Every required hole needs a support, and every support under the board needs a matching hole. The tray may already have some fixed raised mounts. Count those as supports and follow the case manual for the rest.

Check screw threads and standoff height before installing the board. Standoffs should support it evenly. A mismatched or loose standoff can cause flex or spin when a screw is removed. When you lower the board later, the holes should align with light positioning. If it rocks, binds on the shield, or needs to be bent, lift it back out and look for the cause. A screw should hold correctly aligned parts in place.

**Practice (about 3 minutes).** Sketch a tray that can fit either ATX or Micro-ATX. Place the smaller board outline over the tray and mark one standoff that would land under circuitry. Explain why you remove it, how you would spot a missing support, and which side of the case you use to seat a separate shield. Trace a plausible intake-to-exhaust path. Use the case diagram if one is available.

#### Quick Self-Check
1. **What happens if an extra brass standoff is left touching the back of the motherboard where there is no screw hole?**
   * **Answer**: It can cause an electrical **short circuit**, preventing the PC from booting or damaging the board.
2. **Which direction do you install a separate metal I/O shield?**
   * **Answer**: From the **inside** of the case outward until all corners click in.

---

### Lesson 03.2 · Processor & Memory Installation
* **Module**: `Module 03 · System Unit Assembly`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Install a CPU, M.2 SSD, CPU cooler, and dual-channel RAM on the motherboard safely before mounting it in the case.

#### Why "Bench Build" First?
Installing the CPU, M.2 drive, RAM and cooler before mounting the board can make cramped connectors and fasteners easier to reach.

Set out the exact CPU, motherboard, RAM kit, M.2 drive, and cooler instructions before starting. Check the motherboard's CPU support list and minimum firmware, the memory generation, both M.2 interface and length, and the cooler bracket for this socket. Identify the recommended RAM pair, CPU fan header, and selected M.2 slot on the manual diagram. A few minutes at this stage prevents having to lift a newly installed cooler to reach a buried screw.

Use the approved ESD work surface and support the board as its manufacturer directs. A clean, rigid nonconductive support can help when appropriate. Keep the outside of shielding bags, metal tools and loose screws away from the underside. The parts stay unpowered for this assembly lesson. Plan the order before opening the socket: some coolers block the nearest RAM slot or cover the M.2 heatsink. Fit accessible parts first when the manuals allow it.

#### Installing the CPU (Zero Insertion Force)
1. **Lift the Retention Arm**: Push the metal lever next to the socket down slightly, slide it sideways, and lift it open.
2. **Find the Alignment Triangle**: Look for the tiny **gold/printed triangle** on one corner of the CPU and match it to the matching triangle on the socket corner.
3. **Drop Gently—Never Push**: Hold the CPU by its edges and lower it straight down. It should sit completely flat with **zero force** (Zero Insertion Force / ZIF).
4. **Lock the Arm**: Lower the metal plate and latch the lever back down. (On Intel LGA sockets, the black plastic protective cover will pop off automatically as you close it—save that cover in case you ever need to return the board!).

Watch the difference between **seating** and **locking**. Seating is when the processor lies flat and correctly oriented in the socket. Locking is when the intended lever or clamp holds it there. Lower the processor vertically while holding the edges and check the alignment from more than one side. The appropriate clamp may take some effort at the end of its travel. If the CPU rocks, sits higher at one corner, or the notches disagree, lift it out and recheck the orientation. Never use the clamp to push a misaligned processor into position. Keep the shipping cover according to the socket instructions.

#### Installing M.2 SSD & CPU Cooler
- **M.2 SSD**: Seat the supported drive at the angle specified by the slot maker. Lower it to the correct standoff or latch, then secure it. Check for protective film on any motherboard heatsink pad.
- **CPU cooler**: Check for shipping film, use the specified paste or supplied pre-applied material, mount as directed, and connect the required fan or pump cable.

For the M.2 drive, find the fastening point for the module length before sliding it in. Some boards use a screw and some a rotating latch. Follow the insertion angle and retention method for the slot. Make sure the drive's contacts are seated, lower the free end to the correct support and secure it there. The board should sit level without a bend. If the board provides a heatsink, remove the intended protective liner from its thermal pad according to its instructions. Inspect any factory-installed drive label before touching it. A drive label and a removable liner serve different purposes.

For the cooler, identify the correct backplate, spacers and screws. A bracket from a different socket can catch a thread but leave the cooler at the wrong height. Follow the cooler's directions for paste amount and pattern. If it has intact pre-applied paste, use that as instructed. Check for a removable film on the cooler base before mounting. Start fasteners evenly and tighten in the order and to the limit the maker specifies. Plug the fan or pump into the recommended header, then check that the cable can reach without crossing blades.

#### Installing RAM (Dual-Channel)
1. Find the recommended slot pair in the manual, then open the moving latch or latches.
2. Line up the notch in the RAM stick's gold pins with the bump in the slot.
3. Press evenly and verify both ends are fully seated. Check the moving latches required by the slot design.

Check the slot diagram for your exact board. Hold memory by its edges, match the off-center notch, and press both ends evenly when the module is square. Some slots have only one moving latch. Compare the height of both ends and check the fixed end as well as the movable latch. If the board flexes unusually or the notch does not match, stop and support the board correctly before trying again.

**Practice (about 3 minutes).** Put these checks in order: match the CPU corner, connect the fan, find the M.2 fastener, inspect the paste or film, and choose the memory slots. Use the manuals to decide where changing the order improves access. Explain what you would do if a drive bends when the screw tightens, a RAM latch stays partly open, or the CPU cannot lie level. After the build, plan a firmware check for the expected CPU, memory capacity, storage and cooling indications.

#### Quick Self-Check
1. **Which two surfaces should you check for removable film before fitting their heatsinks?**
   * **Answer**: Check for the removable film on the cooler’s base and on any M.2 heatsink thermal pad. Remove those films according to their instructions.
2. **How much force should it take to drop a CPU into its socket?**
   * **Answer**: **Zero force**—if it doesn't sit completely flat on its own, check the triangle alignment.

---

### Lesson 03.3 · Storage Drive Mounting & Expansion Card Installation
* **Module**: `Module 03 · System Unit Assembly`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Mount the motherboard into the chassis, install SATA storage drives, and seat a graphics card in the primary PCIe slot.

#### Mounting the Motherboard into the Case
1. Gently lower the assembled motherboard at a slight angle so the rear ports slide cleanly into the I/O shield.
2. Align the motherboard holes over the brass standoffs.
3. Insert all mounting screws (usually 6–9 screws) and tighten them snug—never crank down so hard that the PCB flexes.

**Dry-fit the route.** Work with AC disconnected and ESD precautions in place. Clear cables from the motherboard tray before lowering the board. Hold the board at safe edges and keep it level. On a case with an integrated shield, move the rear ports toward the opening while finding the standoffs. With a separate shield, make sure its metal tabs do not enter the ports. Check the board through the screw holes before starting any fasteners. If a hole will not line up, lift the board and look for a cable, incorrect standoff, or misfitted shield.

Start all required screws loosely so you can confirm alignment. Tighten evenly as the case or board maker directs. A motherboard should lie flat, remain supported and feel stable. It is easy to mistake a long drive screw for a motherboard screw. If a screw binds early, remove it and compare threads. Keep unused screws in the tray and account for any that fall. Never restore power while a screw may be trapped below the board.

#### Mounting 2.5" SSDs & 3.5" HDDs
- **2.5" SATA SSDs**: Mount onto rear motherboard-tray brackets or PSU shroud sleds using fine-thread M3 screws. They have no moving parts, so orientation doesn't matter.
- **3.5" HDDs**: Slide into the lower drive cage using tool-less trays or coarse #6-32 screws with rubber vibration grommets.
- Connect a **SATA data cable** from each drive to the motherboard's SATA ports (avoid ports disabled by M.2 sharing—check your manual).

A 2.5-inch SSD may use a flat tray behind the motherboard or a bracket in a drive cage. A 3.5-inch HDD is heavier and has moving parts. Mount it using the correct tray, screws or vibration-isolating hardware from the case manual. Handle it gently and keep it from sliding as you attach the tray. Leave clearance for the two SATA connectors and orient the drive so the panel can close without bending its plugs.

Follow the data path from the drive to a supported SATA port on the motherboard. The separate wide SATA power connector comes from the PSU. Both have keys. Look before plugging in so you do not split a connector or push it in backward. Route the cables with enough slack to unplug the housing later. Check your board's lane-sharing table if a previously working SATA port disappears after installing an M.2 device. Some slot combinations disable specific ports.

#### Installing the Graphics Card (GPU)
1. **Choose the recommended PCIe slot**. Use the motherboard manual to identify the primary graphics slot and its wiring.
2. **Remove Case Expansion Covers**: Unscrew 2 (or 3) metal slot covers on the back of the case matching the GPU's thickness.
3. **Open the PCIe Latch**: Push the retention tab at the right end of the PCIe x16 slot open.
4. **Seat & Screw**: Align the GPU's gold PCIe fingers and rear bracket tabs, then press straight down evenly until the **slot latch clicks locked**. Immediately secure the GPU's metal bracket to the case with screws so it doesn't sag or pull out.

Expansion cards occupy space in two ways. The connector seats into a slot on the motherboard. The card's bracket also occupies one or more openings in the back of the case. Compare the GPU width and length with the case, then remove only the covers it needs. Identify the recommended slot from the board manual and open its retention latch. Align the connector and bracket together before pressing evenly. If the bracket hangs on the case lip, correct that first instead of forcing the card.

Fasten the bracket before letting go. Heavier cards may have a support prescribed by the vendor. Check that a support does not touch a fan or exposed contacts. Many GPUs require a separate power lead from the PSU. Confirm the model's connector and routing instructions. When later connecting the display, use the appropriate output on the graphics card for that setup. If you need to remove the card, isolate power, remove its cable and screws, then release the slot latch according to the motherboard manual. Pulling against a closed latch can damage the socket.

**Practice (about 3 minutes).** Draw the rear of your case and mark the slots needed for a two-slot card. Make a connection checklist for a SATA SSD that reads back the destination of both cables. Consider two assembly faults: a tray slides freely but the SSD vanishes when the side panel closes, and a GPU's rear bracket cannot meet the screw hole. Explain the visual checks you would do with power disconnected before replacing any parts.

#### Quick Self-Check
1. **Why check the motherboard’s recommended slot before fitting a graphics card?**
   * **Answer**: A full-length slot can be wired for fewer lanes. The manual identifies the slot intended for the graphics card.
2. **What secures a heavy graphics card besides the motherboard slot latch?**
   * **Answer**: Screws fastening its metal rear I/O bracket to the PC case.

---

### Lesson 03.4 · Power Supply Unit Mounting & Cable Management
* **Module**: `Module 03 · System Unit Assembly`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Mount the PSU correctly, connect core internal power cables, and manage cables for clean airflow.

#### Mounting the PSU
1. Find the PSU fan intake and align it with the case’s intended ventilation path. Use a filtered outside intake when the case specifies one.
2. Secure the PSU with the manufacturer-specified mounting screws and support it until fastened.

Find the PSU mount and its air intake on the case drawing. Many bottom-mounted cases provide a filtered opening underneath so the PSU draws room air and exhausts it out the back. That opening needs clearance from desk surfaces or flooring. If the case instead provides an internal intake path, follow its specified orientation. A dust filter does not help an intake blocked by carpet. Look for clearance to insert the AC plug from outside and remove the filter without turning over the whole build.

A PSU is heavy. Support it until all designated screws are installed and use the screws supplied or specified for the mount. A long screw can damage parts inside the enclosure. Keep the PSU unplugged while mounting it and throughout internal wiring. The enclosure stays closed, even if you suspect a failed PSU. An electrical smell, damaged inlet, loose parts inside, or signs of scorching calls for instructor review before use.

#### Connecting Power Cables in the Right Order
Always route tight cables *before* bulky ones:
1. **8-Pin (4+4) EPS CPU Power**: Route behind the motherboard tray up to the **top-left corner** of the motherboard. Plug it in firmly until the plastic clip locks. *(Forgetting this is a classic beginner error—see Troubleshooting Case #TS-004!)*
2. **24-Pin ATX Motherboard Power**: Route through the main right-side grommet and press firmly into the right edge of the board until the clip clicks. Support the underside of the board slightly if it flexes.
3. **GPU power**: Use the lead or approved adapter specified for the card and PSU. Confirm full seating and the prescribed bend clearance.
4. **SATA Power**: Connect to any 2.5" SSDs, 3.5" HDDs, or fan/RGB hubs.

**Make a cable map before plugging in.** Read the labels on each lead at both ends and list its destination. For a modular unit, check that the cable belongs to this exact compatible PSU family according to its documentation. A connector can fit at the PSU end yet have different electrical connections. Choose the motherboard's 24-pin main lead, its required CPU EPS lead, any GPU leads specified by the graphics card maker, and SATA power for drives or hubs that need it.

There is no need to energize the PC between individual connections. The order here is for access and tracking. Route a CPU cable through the upper grommet before fitting a large cooler or case fan if that makes the socket easier to reach. Hold connectors by their housings, match their keyed shape and check that each required latch sits fully over its tab. Support the board as needed while seating a stiff 24-pin plug. Check which EPS ports the board requires for your configuration instead of assuming an extra socket is mandatory.

When a graphics card uses a high-power plug, obey its vendor's instructions for cable type, full insertion, bend clearance, and adapter connections. Check that closing the side panel will not push the plug out of alignment. Leave the cable in a smooth curve behind the connector. If the available cable or clearance fails the requirement, stop and resolve the fit before applying power.

#### Cable Management Best Practices
- Route excess slack behind the motherboard tray using the case's tie-down loops and velcro straps.
- Keep cables clear of **spinning fan blades** (CPU cooler, GPU fans, case fans).
- Leave a little slack at sharp bends so connectors aren't pulled sideways out of their sockets.

Run bulky cables along the case's designated channels and thin leads where they can reach without crossing a fan. Leave enough slack at latches for future removal. Keep cable ties snug enough to hold the bundle without pinching insulation. Reusable straps are useful near parts you may need to service. If you cut a plastic tie, protect the bundle and avoid leaving a sharp edge or loose offcut inside the case.

Before closing the rear panel, move it into its normal position without forcing it. If it bows outward, look for a bundle pressed against the panel or a plug bent sideways. Add a gentler route or redistribute the bundle. Finally follow each essential lead by sight from source to destination. A tidy appearance is useful only if every cable is correctly seated and the fans have clear paths.

**Practice (about 3 minutes).** Sketch a routing path for the EPS cable, 24-pin cable, GPU lead, and SATA power branch. Mark where you would leave service slack and where a fan or panel could trap a cable. A classmate offers a visually identical spare lead from a different PSU. Explain how you would decide whether it is compatible and what you would do if you cannot verify it.

#### Quick Self-Check
1. **If your PC case has a bottom dust filter under the PSU, which way should the PSU fan face?**
   * **Answer**: **Downward**, so it draws cool outside air through the filter.
2. **Where does the 8-pin (4+4) EPS CPU power cable plug in?**
   * **Answer**: The motherboard’s CPU/EPS power header, often near the CPU socket. Use the board diagram to identify it.

---

### Lesson 03.5 · Front Panel Header Wiring & Pre-Boot Verification
* **Module**: `Module 03 · System Unit Assembly`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Wire front panel case buttons, LEDs, and USB/audio headers accurately, and run a 5-point pre-boot check.

#### Wiring the Front Panel (`F_PANEL` / `JFP1`)
The case’s buttons and indicator lights connect to the front-panel header. Use the pinout in the board manual.
- **`POWER SW` (Power Switch)**: Non-polarized (either orientation works)—turns the PC on.
- **`RESET SW` (Reset Switch)**: Non-polarized—restarts the PC.
- **`POWER LED +` / `POWER LED -`**: Polarized (`+` must match `+`). Lights up the case power button.
- **`HDD LED +` / `-`**: Polarized (`+` must match `+`). Blinks when storage is active.

A **header** is a group of exposed pins to which a cable connects. The front-panel header links the case's buttons and indicator lights to the board. Find it in the exact model's manual, then match board markings, pin numbers and empty keyed positions. Printed letters on the board can be hard to read from above. Use a light and turn the manual diagram to the same orientation as the board before touching a plug.

Work with the PC isolated from AC power. Identify power switch, reset switch, power LED and drive activity LED leads by their labels. A switch momentarily joins two pins when pressed, so its ordinary two-wire connector has no positive or negative orientation. An LED conducts in one direction and uses polarity. Consult the case labels for the positive lead. Connect one labeled plug at a time and press straight onto the intended pins. A connector on the wrong pair can make the normal power button appear dead.

If the power button works but an LED stays dark, verify the case's lead and the exact pins with the computer unplugged. For a simple indicator wired to the correct pair, reverse it only if you confirm its polarity was backward. Do not move a connector to a different header or assume that missing activity means the drive is dead. Some cases lack certain indicators or use a combined front-panel block and adapter.

#### Other Front-Case Headers
- **USB 3.0 (19-Pin Blue Header)**: Has a **notched key**—align carefully! The pins are fragile and bend easily if forced at an angle.
- **USB-C (Type-E Key-A)**: Small silver rectangular header; clicks in smoothly.
- **HD Audio (`JAUD1`)**: Bottom-left corner of the motherboard; has one blocked pin hole so it only fits one way.

USB and HD Audio headers may both be near the board edge. Check their names and keyed positions. A missing pin is a guide, not permission to force a connector to fit. The large front USB cable can pull sideways if bent immediately at the header. Route it before connecting and give it a smooth bend. Some cases have front USB-C, which may require a separate board header. Confirm both sides support the connection. Leave unsupported cables securely parked away from moving parts.

Distinguish a fan's motor power lead from its lighting lead. Fan speed control and decorative lighting use different headers. Addressable lighting commonly uses a different voltage and pin pattern from standard RGB. Use only the match documented for the device and board. A practical check is to write the destination beside each case lead on a piece of paper before connecting anything.

#### The 5-Point Pre-Boot Verification Checklist
Before plugging the PC into the wall:
1. **24-Pin ATX & 8-Pin EPS CPU** cables fully clicked in?
2. **RAM modules** fully seated at both ends, with the slot’s moving latches engaged?
3. **CPU cooling** mounted with packing film removed and the required fan or pump connections made?
4. **GPU** seated, screwed to case, and PCIe power plugged in?
5. **No loose screws or stray cables** touching fan blades or resting on the motherboard?

Restore power only after the checks pass. During first boot, keep hands and tools outside the computer.

Use the checklist as a deliberate second pass. Verify the CPU and board power leads, memory seating, required GPU connections and display path, cooling hookup, and absence of tools or obstructions. Trace the case power switch to its intended pins. If a cable route or loose screw worries you, keep power disconnected until you can see the area clearly. Check that the cooler and any pump are installed according to the manuals before any powered test.

For first boot, place the PC in a stable position and connect the required display and input devices. Keep hands and tools outside while the machine is energized. Watch the indicators from a safe position. Some systems spend time training memory before the first picture appears, so follow the board's timing guidance. If you see smoke or sparks, smell burning, or hear grinding, switch off and isolate power as the workshop directs. After a normal start, verify that firmware recognizes the expected CPU, RAM and drives, and check cooling before moving to OS setup.

**Practice (about 3 minutes).** Use a motherboard manual or draw a two-row header. Mark where the power switch and power LED would go, then explain which plug orientation matters. Walk through the five-point check on an unpowered class build or sketch. Your case light does not turn on but firmware opens normally. List what that observation proves, what it leaves uncertain, and the first check you would make after powering down.

#### Quick Self-Check
1. **Which front panel connectors care about `+` and `-` polarity?**
   * **Answer**: **`POWER LED`** and **`HDD LED`** (switches like `POWER SW` and `RESET SW` do not).
2. **Where is the `HD Audio` header usually located on a standard ATX/mATX motherboard?**
   * **Answer**: Often near the lower-left edge, but check the exact board manual and header marking.

---

## 5. Module 04: BIOS & Operating Systems

### Lesson 04.1 · UEFI/BIOS Firmware Architecture, Access Keys & Configuration Navigation
* **Module**: `Module 04 · BIOS & Operating Systems`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Enter UEFI/BIOS setup, interpret system health telemetry, and enable XMP/EXPO memory profiles.

#### What is UEFI/BIOS?
Before Windows or Linux starts, motherboard firmware initializes hardware and starts the configured boot software. Most modern boards use UEFI, though their setup screen may still be called BIOS.

**Firmware** is software stored on hardware that can start before a drive or operating system is available. The term BIOS is commonly used for the setup screen even on modern boards that implement UEFI. During startup, firmware initializes the processor and memory, checks hardware enough to continue, and looks for a boot entry it can launch. **POST**, or power-on self-test, is the collection of early startup checks. You can usually open firmware setup on a machine with no operating system as long as enough hardware initializes.

A useful way to read setup is to separate observations from choices. A list entry saying a drive is present is an observation. Moving an entry in the boot menu is a choice. A displayed fan speed tells you about one header or sensor. It does not prove that all cooling parts work. Watch values long enough to notice a trend, and compare them with the motherboard, cooler and CPU documentation.

#### How to Enter UEFI/BIOS
Immediately after pressing the power button, tap the setup key repeatedly until the BIOS screen appears:
- **Desktop Motherboards (ASUS, MSI, Gigabyte, ASRock)**: Usually **`Delete`** or **`F2`**.
- **Laptops / Pre-builts (HP, Dell, Lenovo)**: Often **`F2`**, **`F10`**, **`F12`**, or a dedicated Novo/Esc key.

Find the setup key for the exact model and distinguish it from the one-time boot menu key. A setup screen usually has hardware, boot and security pages. A boot menu instead offers a temporary device choice. Connect a wired keyboard to a supported port if the first keyboard is unavailable early in startup. Some wireless devices begin working only after a driver loads. If a Windows system boots too quickly to catch the key and offers the option, use its advanced startup menu to enter UEFI Firmware Settings. On school-owned devices, ask before changing anything.

Inside setup, record the board's firmware version and note how to exit without saving. A simple worksheet can include expected hardware, detected hardware, temperature trend, CPU fan reading and storage entries. Photograph only settings you are authorized to record, and avoid capturing recovery keys or account information. If you accidentally move a setting while exploring, use the discard option.

#### Essential First-Boot BIOS Checks
1. **EZ Mode Overview**: Confirm your exact **CPU model**, total **RAM capacity**, and **storage drives** are detected.
2. **CPU temperature**: Watch the trend and compare with model guidance. A rapid rise or cooling fault calls for stopping the test.
3. **Memory profile**: Check the default speed first. XMP or EXPO applies optional speed, timing and voltage settings on compatible hardware.
4. **Save and exit**: Save only intentional changes. Use the discard option after an inspection or an accidental adjustment.

**Read a safe first-boot baseline.** Find the exact CPU and total memory, then compare with the inventory. A two-module kit expected to provide 32 GB that shows only 16 GB needs a seating and slot check. If a drive is absent, write down whether it is missing from the hardware list or merely from the boot entry list. A blank drive may be detected without containing a bootable system. Temperature varies with hardware and room conditions. Compare against model guidance. Shut down if temperatures climb rapidly, reach unsafe limits, or a fan or pump that should be running is stalled. Isolate power before checking the mount, protective film or cable.

**Try a memory profile only on an approved system.** XMP and EXPO are stored profiles for speed, timings and voltage. Motherboards may call the setting something different. The higher profile can overclock the memory subsystem and is optional. Start at the supported defaults, check compatibility, and learn the board's documented reset procedure first. Select the approved profile, review the changed settings, then save and restart. Watch for memory training, the process in which firmware finds reliable settings for memory communication. Follow the board's guidance before deciding it has failed. Verify detected speed and memory stability. If crashes or failed starts begin after the change, restore the known-good defaults and retest. [AMD memory profile guidance](https://www.amd.com/en/products/processors/technologies/expo.html)

**Practice (about 3 minutes).** Sketch a setup screen and write the expected and detected values for a fictional build with two 16 GB modules and an empty SSD. One module is missing and the SSD appears under storage but not boot entries. Explain what to investigate before changing a profile. Describe one reason to exit without saving and one sign that requires stopping a powered test.

#### Quick Self-Check
1. **Why does newly installed DDR5-6000 RAM often show up at 4800 MT/s on first boot?**
   * **Answer**: Many kits advertise a profile speed above their default settings. The initial speed depends on the motherboard, CPU and memory configuration.
2. **What temperature clue tells you to stop a first-boot check?**
   * **Answer**: Stop if the temperature rises rapidly, exceeds manufacturer guidance, or accompanies a cooling fault. The expected reading varies by setup.

---

### Lesson 04.2 · Security Settings (Secure Boot, TPM 2.0, CSM) & Hardware Virtualization
* **Module**: `Module 04 · BIOS & Operating Systems`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Configure modern firmware security features (TPM 2.0, Secure Boot, UEFI mode) and virtualization extensions.

#### Modern Security Features Explained
- **TPM 2.0**: A security module used to help protect keys and record startup measurements. It can be implemented by a chip or firmware.
- **Secure Boot**: Checks early boot software against the firmware’s trust policy in UEFI mode.
- **Compatibility Support Module (CSM)**: An option that supports legacy boot on some UEFI boards. Leave it disabled on an approved modern UEFI build.

**Follow the chain of trust.** UEFI starts before the operating system. A bootloader is the program it launches to start the OS. Secure Boot checks whether boot software is trusted under the firmware's policy. A valid signature provides evidence that a signer approved a particular piece of software. It does not replace system updates or protect against every form of malware. Keep the default trust settings unless your instructor or system administrator provides a specific approved procedure. A custom installer may be rejected if it lacks the required trust or has been altered.

A **Trusted Platform Module** provides functions for protecting keys and recording measurements of the startup environment. It can be a separate chip or a firmware implementation such as Intel PTT or AMD fTPM. Windows can use it as part of BitLocker disk protection. **Clearing the TPM** removes keys or records held there and can make encrypted data inaccessible without recovery information. Enabling a supported TPM is a separate operation from clearing it. If you are asked to clear one, stop and verify that you have permission, a verified backup and the right recovery key before any change.

CSM is a compatibility option that can start older boot software in a legacy mode. Modern Windows 11 setups call for UEFI with Secure Boot capability and TPM 2.0. A machine currently starting in legacy mode from an MBR drive may fail to start if you disable CSM without preparing the installation. First record its current mode and partition style through the operating system or setup. On an existing machine, use an approved migration plan or ask its administrator. On an empty class PC, follow the modern UEFI installation plan in the next lesson.

**Example.** Two otherwise similar workstations show different startup settings. One reports UEFI with Secure Boot off. The other reports Legacy. On the first, you can check whether Secure Boot is available and why it was left off. On the second, switching to UEFI can prevent the existing installation from starting. Check the drive layout and administrator's migration plan first. In both cases, note TPM status separately. A TPM report describes what the system can use to protect keys. It does not tell you which startup policy was applied. [Microsoft Windows 11 requirements](https://support.microsoft.com/en-us/windows/experience/compatibility/windows-11-system-requirements)

**Read first, then change one setting.** On a working Windows machine, System Information can show BIOS Mode and Secure Boot State. Your organization's tools may also report whether the TPM is available and its specification version. Write down the starting state and make sure recovery information is stored somewhere authorized and accessible outside the machine. Use the firmware manual to find the setting, review the save summary, and check the result after rebooting. A recovery prompt is a cue to use the approved key or contact the owner. It is not permission to reset the machine. [Microsoft Windows recovery guidance](https://support.microsoft.com/en-us/windows/experience/backup-recovery/recovery-options-in-windows)

#### Hardware Virtualization (`Intel VT-x` / `AMD-V` / `SVM`)
If the virtual machine software requires hardware virtualization, check the firmware’s CPU virtualization setting and the platform’s approved setup steps.

A **virtual machine** is a software-defined computer. Its guest operating system runs within a host computer with assigned resources such as RAM and disk space. Hardware virtualization extensions help the host manage guest instructions safely and efficiently. Intel often labels the processor option VT-x or Intel Virtualization Technology. AMD boards often call it SVM. Options such as VT-d or IOMMU concern device access and are separate from the basic CPU switch. Only enable the options required by your course environment and its security policy.

For an approved virtual machine exercise, check whether virtualization is already enabled, locate the correct setting if necessary, and restart after saving. Verify the setting in the host OS or virtualization tool. The firmware switch makes the capability available, but the OS may still need its hypervisor feature, supported software, or enough spare memory. A virtual machine error after enabling the switch may have one of those other causes.

**Practice (about 3 minutes).** A classmate wants to run a practice VM on an encrypted Windows PC. Sort these settings by role: Secure Boot, TPM, CSM and VT-x/SVM. Decide which one to check for the VM and which action could disrupt disk access. Sketch a safe verification sequence that starts by recording the current settings and ends with a successful test VM start.

#### Quick Self-Check
1. **Which two firmware security features are mandatory for a standard Windows 11 installation?**
   * **Answer**: **TPM 2.0** (PTT/fTPM) and **Secure Boot** capability (UEFI mode).
2. **What should CSM (Compatibility Support Module) be set to on a modern Windows 11 PC?**
   * **Answer**: **Disabled** (so the system runs in pure UEFI mode).

---

### Lesson 04.3 · Storage Initialization, Partition Schemes (GPT vs. MBR) & Boot Priority Setup
* **Module**: `Module 04 · BIOS & Operating Systems`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Contrast GPT and MBR partition schemes and configure boot order to install an operating system from USB.

#### GPT vs. MBR Partition Schemes
Before a drive can hold an operating system, it is initialized with a partition table:

| Feature | MBR (Master Boot Record) — Legacy | GPT (GUID Partition Table) — Modern |
| :--- | :--- | :--- |
| **Firmware Mode** | Legacy BIOS / CSM | **UEFI** |
| **Addressable capacity** | About 2 TiB with 512-byte logical sectors | Supports much larger disks |
| **Partition count** | Four primary entries | Commonly 128 partitions on Windows |
| **Reliability** | Single partition table at start of drive | Redundant backup header + CRC error checking |

Choose GPT with UEFI for a modern Windows installation. Follow the operating system’s requirements for other systems.

A **partition** is a region of a drive treated as a distinct area. A **partition table** records where those regions begin and end. A **file system** describes how files are arranged inside a partition. GPT and MBR are partition table formats. NTFS or FAT32 are file systems. A folder named Windows and a drive labeled GPT tell you different things. A UEFI Windows installation normally puts small startup files in an EFI System Partition and the operating system in a separate main partition.

The MBR capacity limit depends on logical sector size. On commonly encountered drives with 512-byte logical sectors it is about 2 TiB. A 4 TB data drive usually needs GPT to use the full capacity in modern setups. Windows normally supports up to 128 partitions on a GPT disk. Backup GPT metadata can help detect or recover from some damage to the table. It does not create a second copy of your files.

A drive can be physically detected but have no suitable boot entry. A completely blank SSD will usually appear in a storage inventory before it appears as an OS boot choice. This distinction helps later with troubleshooting. A missing hardware entry calls for a different investigation than a present drive with no bootable system.

After installation you may see several partitions where there was one area of unallocated space. Windows can create an EFI System Partition for startup files, a main partition for Windows and data, and a recovery partition. The small partitions may have no drive letter. That is expected. A healthy PC can depend on them even though they do not appear alongside the main drive in File Explorer. Use the installer or disk management tools to identify them and leave them in place during routine service. [Microsoft guidance on UEFI and GPT partitions](https://learn.microsoft.com/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions?view=windows-11)

#### Setting Boot Priority Safely
1. Create a bootable OS USB flash drive (8 GB+, e.g., using the official Microsoft Media Creation Tool or Rufus).
2. Plug the USB into a rear motherboard port, power on, and either:
   - Press the **One-Time Boot Menu key** (`F8`, `F11`, or `F12` depending on brand) and pick **`UEFI: [Your USB Drive]`**, **OR**
   - If necessary, change the permanent priority after recording its original order. Restore normal internal-drive startup after installation.

**Prepare an installer without risking data.** Use the OS publisher's approved media creation instructions. Writing installation media usually erases the selected USB stick, so use an empty or authorized drive and verify its identity before writing. If you are installing to a used PC, back up data first and confirm who can approve changes. Record the target disk by model and capacity. Two drives with the same capacity can be easy to confuse. Ask for help if the installer does not identify the drive clearly. Disconnect secondary drives only with the PC isolated and when the machine's service instructions and workshop policy allow it.

A **one-time boot menu** applies only to the upcoming startup. Use the model's documented key and choose the UEFI USB entry when installing Windows in UEFI mode. The normal internal-drive priority can stay in place. A permanent boot-order change affects future startups. Record the original order before making one. If the installer returns to its first screen after a restart, check which device actually booted. Use the correct internal OS boot entry or remove the media when the installer instructions say it is safe. Do not pull the USB while files are still being copied.

If a Windows installer reports that the selected drive has the wrong partition style, identify how the installer was started, which disk is selected, and whether that disk contains needed data. Rebooting the USB in the intended mode can be enough for a mode mismatch. Deleting partitions or converting in place changes disk data; it requires authorization and a verified backup. On an approved blank target disk, the installer can create the needed partitions in unallocated space.

**Practice (about 3 minutes).** A new PC has a 500 GB blank SSD and a 4 TB drive containing class recordings. Sketch the boot and storage choices you expect to see. Write down what you will verify before selecting the USB or touching any partition. Explain which order to restore when the installation is finished and why a missing startup entry for the blank SSD is expected at first.

#### Quick Self-Check
1. **Why can't an MBR-formatted drive use all 4 TB of a new 4 TB hard drive?**
   * **Answer**: With common 512-byte logical sectors, MBR can address only about 2 TiB. GPT is the usual choice for the full drive.
2. **Which boot entry should you select when installing Windows 11 from a flash drive?**
   * **Answer**: The **`UEFI:`** prefixed USB entry.

---

### Lesson 04.4 · Clean Operating System Installation, Driver Deployment & Post-Installation Updates
* **Module**: `Module 04 · BIOS & Operating Systems`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Perform a clean OS installation, deploy official hardware drivers in the right order, and verify device health.

#### Clean OS Installation Workflow
1. Boot from your UEFI USB installer.
2. Follow the current installer’s prompts for a clean installation.
3. Select unallocated space on the verified, approved blank target. Windows Setup creates the partitions it needs.
4. Complete the out-of-box setup (region, keyboard, user account).

**Define a clean installation before starting.** It sets up a fresh OS and can erase files, apps and settings on the selected target. For a real machine, get the owner's approval, back up needed data to a separate destination, and open a sample file from the backup to verify it. Record the OS edition, required applications and recovery information. Disconnect the backup drive before proceeding. Use official installation media for a supported OS and check that the machine meets its requirements. Work on a designated classroom target or virtual machine during practice. [Microsoft Windows recovery and installation options](https://support.microsoft.com/en-us/windows/experience/backup-recovery/recovery-options-in-windows)

Boot the USB in the intended mode. Installer wording can change by version, so look for the clean-install choice and the disk selection screen in the publisher's current instructions. Compare the target disk model and capacity with your notes. Choose unallocated space on the approved blank disk. On an existing disk, stop unless the owner has authorized the exact partitions the installer will replace. Do not delete a partition to see what happens. If you temporarily disconnected a secondary drive, reconnect it only after shutting down and following the service steps.

Read each out-of-box prompt before accepting it. Select the appropriate region, keyboard, network and account for the lab. If the setup restarts and shows the beginning of the installer again, check the boot entry before repeating the disk steps. Once the OS starts from its own disk, label or safely remove the installer. Keep the backup separate until you have verified the new system.

#### Driver Deployment Order (Best Practices)
Use the operating system’s update facility and the hardware vendor’s packages for your exact model.
1. **Chipset Driver** (from your motherboard manufacturer's support page—lets Windows manage CPU power states, USB, and PCIe properly).
2. **Network / Wi-Fi / Audio Drivers** (from the motherboard support page).
3. **Graphics driver**: Use a supported package from the system or graphics vendor if needed.
4. **Windows Update**: Run until all security patches and cumulative updates complete, then restart.

A **driver** translates operating system requests into instructions a hardware device understands. A basic display driver may show an image while offering limited acceleration or refresh rates. A network adapter may require a particular driver before it can connect. On a prebuilt PC, use the PC maker's package for the exact model when it provides customized drivers. On a custom build, check the board or device maker's support page and the OS's update facility. Avoid driver bundles from unknown websites. Download any necessary offline network driver before starting if you expect the OS to lack connectivity.

Treat the listed order as a common plan. Follow any model-specific dependencies, install the needed platform and network drivers, then address graphics and other device functions. Windows Update can supply suitable drivers and security fixes. Reboot when prompted, note your changes and retest before installing optional packages. Installing many third-party packages in one batch makes it harder to identify which one caused a new problem.

#### Verifying Everything Worked
Open **Device Manager** (`Win + X` → Device Manager). Every category should look clean with **zero yellow exclamation triangles** (`!`) or "Unknown Device" entries. Also check **Display Settings → Advanced Display** to set your monitor's true refresh rate (e.g., 144Hz or 165Hz instead of 60Hz!).

Check Device Manager for warnings and verify daily functions. Connect to the approved network, play a short sound, test a mouse or keyboard, and confirm the display shows its supported resolution and refresh rate. Retest after a restart. A warning icon means you should read the device status and identify the hardware before choosing its driver. The absence of warnings is useful evidence, but it does not show that the correct display mode or every external port was tested.

When a check fails, record the exact behavior and whether it worked before the last restart. If the monitor shows a desktop but its expected refresh rate is missing, look at the monitor settings, cable and port specifications before swapping drivers. If the network adapter works only on a cable, test Wi-Fi separately on the approved network. Restore data only after the system starts reliably. Keep a short handover note with the OS version, installed updates, the results of your tests and any work still needed.

**Practice (about 3 minutes).** Write an installation checklist for a PC with a blank system SSD and a second disk that holds photos. Include a stop point if the disks cannot be told apart, one method to get the network driver without internet access, and a five-item acceptance checklist. The desktop opens but Device Manager lists an unknown network device. Choose the trusted source and exact model information you need before installing anything.

#### Quick Self-Check
1. **Why is it helpful to leave only your target OS drive connected during a clean Windows install?**
   * **Answer**: It prevents the installer from accidentally placing the hidden EFI boot partition on a secondary drive.
2. **Where should you check after installing drivers to confirm no hardware is missing a driver?**
   * **Answer**: **Device Manager** (look for zero yellow warning triangles).

---

## 6. Module 05: Networking Fundamentals

### Lesson 05.1 · Network Topologies, Hardware Devices & The Physical Layer
* **Module**: `Module 05 · Networking Fundamentals`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Identify the roles of NICs, switches, routers, and modems in a Star topology local network.

#### How Local Networks Are Shaped (Star Topology)
A **star topology** connects endpoints to central equipment. A single desktop’s cable can fail independently, while loss of the central switch can affect many devices.

Imagine a computer lab with eight desktops. A separate cable runs from each desktop to a switch. Viewed from above, the cables look like spokes around a hub. If one cable is damaged, one desktop may lose its wired link while the others keep working. If the central switch loses power, all eight may lose access through it. That difference is useful evidence. Ask which users are affected before touching any equipment.

The **physical layer** is the part of networking that moves signals over a medium such as copper, fiber or radio. A cable, its plugs and the electrical signals are physical-layer concerns. A light next to the Ethernet port often indicates that the two ends established a link. Activity lights may flash when traffic moves, but the labels and colors depend on the equipment. Link does not guarantee a valid IP address or an internet connection. No link is a good reason to inspect power, the plug, the cable and the port before changing software settings.

A classroom can contain more than one small star. Two switches might connect separate rows of computers, and each switch might have an uplink to the rest of the school network. An **uplink** is a connection from one piece of network equipment to another part of the network. If the uplink fails, a row may still be able to talk to devices on the same switch while losing access to shared resources beyond it. Label the uplink and trace its path rather than assuming every cable goes directly to the internet.

#### Key Networking Hardware Devices
| Device | What It Does | Real-World Analogy |
| :--- | :--- | :--- |
| **NIC (Network Interface Card)** | Built-in Ethernet/Wi-Fi chip inside your PC; has a unique **MAC address** | Your house's mailbox |
| **Switch** | Connects multiple wired devices *inside* the same local network (LAN) using MAC addresses | An internal office mailroom sorting letters between desks |
| **Router** | Connects your local network (LAN) to the internet (WAN) using **IP addresses**; usually includes DHCP & Wi-Fi | The post office gateway sending mail outside your building |
| **Modem or fiber terminal** | Connects the site to the provider’s access medium | A translator at the border |

**Trace a print job.** Your PC's **network interface controller**, or NIC, sends network traffic. A wired NIC sends it through the cable to a switch. The switch learns which Ethernet hardware addresses, called MAC addresses, are reachable through its ports and forwards ordinary local traffic toward the intended device when it knows the destination. If the printer is on the same local network, the router may not be involved. If the destination is on another IP network, the router forwards traffic between the networks.

A **modem** or fiber network terminal connects the site to the internet provider's access equipment. An **access point** bridges wireless clients to the network. Many home units combine a router, switch, access point and sometimes a modem in one box. Identify the job a device is performing even if the labels on the outside group several jobs together. A LAN port commonly connects local devices, while a WAN or internet port connects upstream. The equipment's labels and wiring diagram resolve ambiguous ports.

**Start with the least disruptive check.** If one workstation is offline, look for its link indication, reseat the external network cable if permitted, and use a known-good patch cable in the approved training network. Compare with a working neighbor. If an entire row is affected, inspect shared equipment and ask the administrator about an outage. Do not reset a shared router or swap unlabeled network cables during class. Record which port and which lead were tested so the next technician can repeat the observation.

**Example.** All desktops in a room can print, but none can open a remote class website. The printing result supports the local route between the desktops and printer. It gives no evidence that the router's upstream link or the remote website works. Tell the administrator what still works, how many devices are affected, and when the failure started. If one desktop alone cannot print and its Ethernet link is down, start at that desktop instead. The same report of “the network is down” can lead to two different checks once you know the scope.

**Practice (about 3 minutes).** Draw four PCs and a printer attached to a switch, then connect the switch to a router and the router to the provider equipment. Add a wireless access point or mark it as a function of the router. Draw a path from a PC to the printer and another to a remote server. Mark which devices are likely affected if one desktop cable fails, the switch fails, or only the upstream provider link fails.

#### Quick Self-Check
1. **Which device connects multiple wired computers together within the same local network?**
   * **Answer**: A **Switch**.
2. **In a Star topology, what happens to the rest of the network if one computer's Ethernet cable is cut?**
   * **Answer**: Only that single computer loses connection; all other devices stay online.

---

### Lesson 05.2 · Twisted-Pair Ethernet Standards, T568A/B Wiring & RJ45 Crimping
* **Module**: `Module 05 · Networking Fundamentals`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Compare Ethernet cable categories, memorize the T568B pinout, and follow proper RJ45 crimping technique.

#### Ethernet Cable Categories
Inside every Ethernet cable are **8 copper wires twisted into 4 pairs**. Twisting the pairs cancels out electromagnetic interference (crosstalk):
- **Cat5e**: Supports **1 Gbps** up to 100 meters (common in older homes/offices).
- **Cat6**: Supports **1 Gbps** (100m) and **10 Gbps** up to 55 meters; tighter twists and often a plastic spline inside.
- **Cat6A**: Supports a 100 m 10 Gb/s channel when the cable, connectors and installation meet the specification.

Each pair carries related signals along conductors that twist around one another. External electrical noise tends to affect both conductors similarly, which helps the receiver distinguish the intended difference between them. Preserving the pair near a termination matters because too much untwisting can increase interference between pairs. **Crosstalk** is unwanted signal coupling from one pair to another. Keep the twists close to the plug as its instructions allow.

Category describes tested cable and channel performance. Good results depend on the full channel, including patch leads, connectors, installation and length. Cat6 can support shorter 10 Gb/s runs under suitable conditions. Cat6A is specified for a 100 m 10 Gb/s channel and comes in both shielded and unshielded forms. For classroom practice, use matching cable, plugs, and tools. A connector designed for a particular conductor size, solid wire, or stranded wire may fail if used on the wrong cable even when the wires fit through it.

#### T568B vs. T568A Wiring Standard
**T568B** is the most common standard in commercial and residential setups. Both ends of a **straight-through** cable (PC to Switch/Router) use the exact same order:

| Pin # | T568B Wire Color | T568A Wire Color |
| :---: | :--- | :--- |
| **1** | **Orange / White** | Green / White |
| **2** | **Orange** | Green |
| **3** | **Green / White** | Orange / White |
| **4** | **Blue** | Blue |
| **5** | **Blue / White** | Blue / White |
| **6** | **Green** | Orange |
| **7** | **Brown / White** | Brown / White |
| **8** | **Brown** | Brown |

The color stripes identify which solid wire is its partner. White/orange and solid orange are one pair. Learn the order in blocks. In T568B, orange occupies pins 1 and 2, blue occupies pins 4 and 5, and brown occupies pins 7 and 8. The green pair occupies pins 3 and 6 around the blue pair. T568A swaps the positions of the orange and green pairs. A straight-through lead uses the same standard at each end. In an existing installation, follow the site standard. Use T568B on both ends for the practice in this lesson.

Read the plug drawing and identify pin 1 before studying the order from left to right. Looking at the plug from the opposite side reverses it. A classroom habit is to put the plug and the printed drawing on the bench in the same orientation and say each wire color once before trimming. Color alone will not reveal a split pair if both ends have the same incorrect wiring. Checking the pairing as well as the pin numbers avoids this trap.

#### 5-Step RJ45 Crimping Best Practices
1. Strip the jacket to the plug maker’s specified length without nicking the conductor insulation.
2. Untwist, straighten, and arrange wires flat in **T568B order** (left to right, Pin 1 to 8).
3. Trim the eight tips evenly at the length specified for the plug.
4. Match the plug diagram and check that every conductor and the outer jacket are in the correct positions.
5. Use the correct crimper, then check the finished cable with a wire-map tester.

**Inspect before crimping.** Use loose, disconnected practice cable. Strip only the jacket length the plug calls for, and cut off and restart a section if a conductor is nicked. Keep the twists close, arrange the conductors, and use the plug maker's trim length and tool. A plug with a load bar or a pass-through design may require its own method. Before squeezing the crimper, check that every conductor reached its stop and that the jacket is under the strain relief. The strain relief grips the jacket so a tug on the lead does not pull individual wires away from contacts.

After crimping both ends, check the **wire map**. A missing number suggests an open conductor. An out-of-order result suggests conductors were crossed. A split pair can have straight pin-to-pin continuity while using one conductor from the wrong pair, so use a tester that detects split pairs when available. A simple continuity tester cannot certify cable category or speed. If a crimp fails, replace the affected plug with a new compatible one. Label a passing sample only after you have checked both ends. [Fluke Networks wire-map testing guidance](https://www.flukenetworks.com/createpdf/en/edocs/linkiqtm-industrial-ethernet-cable-network-tester)

**Practice (about 3 minutes).** Cover the table. Draw eight pin positions, assign the T568B colors, then check your work. Circle the two pins that contain the green pair. A tester reports continuity for all pins but warns of a split pair. Identify which earlier checks you would repeat. Explain why the cable jacket, rather than the eight bare-insulated conductors, needs to sit in the plug's strain relief.

#### Quick Self-Check
1. **Why are the 8 wires inside an Ethernet cable twisted in pairs?**
   * **Answer**: To cancel out electromagnetic interference and crosstalk.
2. **Which two pins are the first two wires (Pin 1 & Pin 2) in the T568B standard?**
   * **Answer**: **Orange/White** (Pin 1) and **Orange** (Pin 2).

---

### Lesson 05.3 · IPv4 Addressing, Subnet Masks, Default Gateways & DHCP vs. Static Setup
* **Module**: `Module 05 · Networking Fundamentals`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Explain IPv4 addresses, subnet masks, gateways, and DNS, and choose between DHCP and Static IP.

#### The 4 Essential Network Settings (Street Address Analogy)
1. **IPv4 Address** (e.g., `192.168.1.45`): Your PC's **unique house number** on the local network.
2. **Subnet Mask** (e.g., `255.255.255.0`): Defines the **neighborhood boundary**—tells your PC which addresses are local (`192.168.1.x`) and which require going out to the router.
3. **Default Gateway** (e.g., `192.168.1.1`): Your **router's address**—the exit gate to reach the internet.
4. **DNS Server** (e.g., `8.8.8.8` or `1.1.1.1`): The **internet's phonebook**—translates human names like `google.com` into numeric IP addresses.

Read an IPv4 address as four decimal numbers separated by dots. Each represents eight bits and ranges from 0 to 255. The address and subnet mask together tell the PC which destination addresses are on its own IP network. The mask `255.255.255.0` has 24 network bits and is also written `/24`. For this mask, `192.168.1.45` and `192.168.1.80` are on the same subnet. `192.168.2.80` is on a different subnet. With a different mask, the boundary can change. Avoid guessing from the first three numbers alone.

For a local destination, the PC tries to reach it on the local network. For a remote destination, it normally sends the traffic to a **default gateway**, a router address reachable through the local network. A wrong gateway can leave the PC able to print locally while it cannot reach remote services. DNS answers questions about names. A **DNS resolver** returns address information or another useful response. It does not forward ordinary application traffic the way a gateway does. A failing resolver can prevent a name from working even though the routing path is healthy.

**Work through a classroom example.** Your PC has `192.168.1.45/24`, its printer uses `192.168.1.80`, and the assigned gateway is `192.168.1.1`. The first two devices can normally communicate locally if they share the network and allow the traffic. The gateway handles traffic to networks outside the local subnet. If the class uses an internal DNS server to find the printer by name, changing to a public resolver can break that name even when public websites still load. Use the DNS values issued for the network.

#### DHCP vs. Static IP
- **DHCP (Dynamic Host Configuration Protocol)**: Automatic! Your router hands out an IP, subnet mask, gateway, and DNS automatically when you plug in. Best for laptops, phones, and everyday desktops.
- **Static IP**: An address and related settings configured manually. Use the network administrator's documented assignment when a device needs a stable address.

**DHCP is a timed loan.** A DHCP server offers an address and related settings for a period called a lease. The client normally renews it automatically. A home router often runs the server; a larger site can place it elsewhere. A **DHCP reservation** lets the administrator arrange for the same client to receive a predictable address while keeping automatic setup. This is useful when a classroom printer needs a stable address and the administrator wants to control assignments centrally.

Set a static address only on an approved device and with documented values. Confirm that the address is available and assigned to that device, the mask is correct, and the gateway and DNS entries match the site plan. Choosing an address outside the dynamic pool does not prove that it is unused. Another printer or server may already hold it. Two devices with the same address can produce intermittent and confusing failures. Do not pick a random unused-looking address. Record the original setting so you can restore DHCP after a temporary exercise.

A result in `169.254.0.0/16` on a Windows DHCP client can be a link-local fallback when it did not obtain a lease. Check the selected adapter, link, Wi-Fi connection and DHCP reachability instead of typing arbitrary static settings. In a practice network you may find that another device on the same port receives a lease. That is useful information about whether to examine just the client or escalate an outage.

**Practice (about 3 minutes).** Draw a table for an assigned `/24` subnet with a PC at `192.168.1.45`, a printer at `192.168.1.80`, and a server at `192.168.2.80`. Mark which destinations are local, which use the router, and which need DNS if addressed by name. Explain which configuration you would choose for a moving laptop and for the printer. Identify what you would ask the administrator before assigning a fixed address.

#### Quick Self-Check
1. **What happens if your PC has a valid IP and gateway, but its DNS server is broken or missing?**
   * **Answer**: Numeric IP connectivity may still work, but the PC may fail to resolve names through the configured DNS server.
2. **Which protocol automatically assigns IP addresses to devices when they join a network?**
   * **Answer**: **DHCP**.

---

### Lesson 05.4 · Command-Line Network Diagnostic Utilities
* **Module**: `Module 05 · Networking Fundamentals`
* **Reading Time**: `10 minutes`
* **Learning Objective**: Diagnose connectivity failures step-by-step using `ipconfig`, `ping`, and `tracert`.

#### The 4-Step Command-Line Network Triage
Open Command Prompt (`cmd`) or Terminal and test from the inside out:

1. **Check Your Own Address (`ipconfig` on Windows / `ip addr` on Linux)**:
   - Look for a valid LAN IP (like `192.168.1.x` or `10.0.0.x`).
   - On a Windows adapter using DHCP, a `169.254.x.x` address often indicates a fallback after the client did not obtain a lease.
2. **Test local IP handling (`ping 127.0.0.1`)**:
   - Tests the local IPv4 loopback path without using the physical network link.
3. **Test your actual default gateway**:
   - A reply is useful evidence of local reachability. No reply needs checking against the site’s ICMP policy and local link.
4. **Test the Internet vs. DNS (`ping 8.8.8.8` then `ping google.com`)**:
   - Compare an approved numeric target with a name lookup. Use the error text to distinguish failure to resolve from an unanswered echo.
   - Run `tracert` toward an approved address to see hops that respond. Silence from one hop is inconclusive.

**Record the symptom first.** Is one app failing or do several services fail? Does the same action work on a second device? Are you using Ethernet, Wi-Fi, or a VPN? Identify the adapter that should carry the traffic. A Windows PC can show multiple adapters in the same output, including virtual ones. Read the output under the correct adapter name. `ipconfig /all` shows details such as DHCP state and DNS configuration. On Linux, `ip addr` lists addresses and `ip route` shows routes. The commands show the current configuration without requiring you to change it.

**Read each result as evidence with a limit.**

- An IPv4 loopback test talks to the local OS using `127.0.0.1`. It can work even with the Ethernet cable removed. It cannot tell you whether the NIC, cable, switch, or internet path is working.
- A reply from the assigned gateway indicates that IP traffic reached that gateway and returned for that test. Use the actual gateway shown for the active adapter. No reply may mean a link or configuration problem, or that the router does not answer ping. Check link lights, compare with a working client and ask what the site allows before drawing a conclusion.
- `ping` uses ICMP echo, a small network message. Some devices filter it even when they accept normal web traffic. A positive reply proves reachability for that kind of traffic at that moment. It does not prove every route, DNS name, or application works.
- `tracert` lists routers that respond as the probe's allowed hop count increases. Asterisks mean there was no response for those probes. If later hops reply, the quiet router may still have forwarded traffic. Look for patterns and combine them with other observations. Avoid declaring a particular router broken from one line.

**Separate names from paths.** On Windows, try `nslookup` with a name permitted in your lab and read the result from the configured resolver. If you can reach an approved numeric test address but get a name-resolution error, check DNS configuration, the resolver and the spelling. If the name resolves but its ping times out, the issue is not simply that the name could not be resolved. Test the service itself if authorized. Modern websites often require the expected hostname and secure certificate, so browsing directly to an IP is a poor substitute for a DNS test.

Use only instructor-approved targets and keep a short record. Example: the active wired adapter shows a link-local address, loopback replies, and there is no expected gateway. That points to local addressing or DHCP access. Loopback success gives no reason to skip the cable and link check. In a second example the gateway responds, a DNS query resolves the destination, and the web application alone fails. Compare service access on another approved client and report the evidence before changing local network settings.

**Read the output literally.** A Windows message that a host name could not be found differs from a timeout after the command printed a numeric destination address. In the second case, the name resolved and the echo went unanswered. Copy the small part of the output that supports your conclusion. On school devices, share addresses or network details only through approved channels. If you make a permitted change, record the previous value before applying it and repeat the same command afterward. That makes the two results comparable.

**Practice (about 3 minutes).** Make a table with columns for command, expected result, observed result, and what it can tell you. Fill it using a fictional PC that can ping its gateway but cannot resolve a class server name. Add an example where a trace has an asterisk in the middle and still reaches its destination. Choose a follow-up that tests the remaining uncertainty without changing several settings at once.

#### Quick Self-Check
1. **If `ipconfig` shows an IP address starting with `169.254.x.x`, what does that tell you?**
   * **Answer**: Your PC failed to get an IP from the **DHCP server** (router) and assigned itself an APIPA fallback address.
2. **If `ping 8.8.8.8` succeeds, but `ping google.com` fails with "Ping request could not find host", what is broken?**
   * **Answer**: **DNS** (Domain Name System) resolution.

---

## 7. Module 06: Maintenance & Diagnostics / Troubleshooting Lab

> **Lab Ownership**: Module 06 is the **exclusive curriculum source** for the **PC-CRAFT Troubleshooting Lab** (`client/pages/troubleshooting.html`), covering all 5 canonical scenarios (**#TS-001 through #TS-005**).

### Lesson 06.1 · Preventive Maintenance Schedules, Thermal Paste Re-application & Dust Mitigation
* **Module**: `Module 06 · Maintenance & Diagnostics`
* **Reading Time**: `10 minutes`
* **Interactive Lab Target**: **Troubleshooting Lab — Case #TS-001 (Heavy Dust Clog & Thermal Shutdown)**

#### Why Preventive Maintenance Matters
Dust can block airflow through filters and heatsink fins. A processor may reduce its speed or shut down to limit overheating. Thresholds vary by model.

Picture a computer that used to run a game smoothly but now slows after ten minutes. Before assuming the processor needs new paste, look for a blocked intake, a stalled fan, warmer room conditions, or a software change. Compare temperatures under the same workload and room conditions if the system can run safely. Look for a trend and compare with model specifications. Some processors are designed to operate at temperatures that would be unusual for a different model. Repeated shutdown, a burning smell, or visible damage calls for stopping the test.

Air moves through filters, past fans, and between the narrow fins of heatsinks. A small mat of dust at the front of a fin stack can obstruct a path that looks clean from another angle. A clogged intake also gives the fan less room air to draw. Check the actual path rather than cleaning only the visible panel. Thermal paste serves a different purpose. It improves contact between two metal surfaces. Replacing it will not correct a stopped fan, blocked filter, or fan cable on the wrong header.

#### Recommended Maintenance Schedule
| Interval | Maintenance Task |
| :--- | :--- |
| **Every 1–3 Months** | Inspect case filters and clean them using the case maker’s method. Let washable filters dry fully. |
| **Every 6 Months** | Inspect accessible heatsink fins, fans and external vents. Use the approved cleaning method. |
| **When the cooler is removed or evidence warrants it** | Renew the thermal interface material according to the cooler instructions. |

Treat the intervals as examples. A PC near the floor, in a dusty room, or around pets may need inspection sooner. A machine in a filtered cabinet can have different requirements. Date each inspection and record what you observed before cleaning. A simple log can include filter condition, fan noise, temperature trend under a repeatable task, and changes made. Over time it tells you what schedule fits that machine.

Clean removable filters according to the case manual. Some can be rinsed and must be fully dry before they return. Others are meant to be brushed. Keep water and cleaning fluid away from electronics. Restore the filters to their intended positions before the next powered test. Check that there is clearance at any exterior vent, especially under a bottom-mounted PSU.

#### Safe Dusting & Repasting Rules
1. **Control fan movement**: With the PC isolated, follow the manufacturer’s instructions to prevent a jet of air from overspinning an accessible fan.
2. **Never Use a Household Vacuum Inside a PC**: Vacuum nozzles generate huge **static electricity (ESD)** charges.
3. **Repasting steps**: Isolate and cool the PC. Follow the cooler’s documented removal, cleaning, application and refitting procedure.

**Dust before disassembling a cooler.** Shut down, disconnect AC and follow the service manual. Let parts cool and set up proper ESD protection. Use the workshop-approved electronics duster in a ventilated area with eye protection. Follow any label limits and aim short bursts away from people. Keep unplugged fans from spinning if the manufacturer directs it. Clear dust from accessible surfaces only. The PSU enclosure stays closed, and service beyond accessible vents belongs with qualified personnel.

Repaste when a cooler is removed or when the manufacturer's guidance and diagnostic evidence support it. Read the removal instructions before loosening anything. Some cooler designs need a particular release motion so a stuck cooler does not pull the CPU out or stress the socket. Clean the mating surfaces as their maker directs, using approved cleaner and a lint-free wipe. Keep cleaner away from contacts and let it dry fully. Apply the specified paste pattern and amount, then install the cooler using its documented tightening sequence and reconnect the fan or pump. Before powering on, make a visual check of the mount, cable and airflow.

After maintenance, start with a firmware check and a light workload. If safe, compare with your previous stable reading and confirm the original symptom is gone. Stop if temperatures rise unusually fast or the fan or pump fails to run as expected. Record the result and leave notes if another technician needs to investigate.

Suppose a machine is cooler after you clear its front filter but still noisy at idle. Check whether a specific fan is obstructed or loose, using the service procedure with power isolated. Compare the noise with the intended fan behavior instead of assuming fresh paste will help. A maintenance record might say “cleaned front filter, checked cooler fan, restarted and ran the same short classroom task.” A future technician can tell what you changed and which symptoms you actually checked.

**Practice (about 3 minutes).** A desktop with a dusty front filter shuts off during a graphics task. Write an inspection order with a safe stop point. Choose two useful things to record before and after cleaning. Explain when you would leave the cooler installed and how you would decide whether to move on to checking its mount.

#### Quick Self-Check
1. **Why should you hold fan blades still when blowing dust out with compressed air?**
   * **Answer**: An air jet can overspeed the fan and damage it.
2. **What happens when thick dust clogs a CPU heatsink's fins?**
   * **Answer**: Less heat escapes, so the processor may throttle or shut down. Lab Case #TS-001 demonstrates this fault.

---

### Lesson 06.2 · The Universal Diagnostic Methodology
* **Module**: `Module 06 · Maintenance & Diagnostics`
* **Reading Time**: `10 minutes`
* **Interactive Lab Target**: **Troubleshooting Lab — Case #TS-002 (and all Diagnostic Workflows)**

#### Think Like a Scientist, Not a Guesser
Beginners often panic and unplug five parts at once. When the PC suddenly works—or stops working worse—they have no idea what caused it. Professional technicians follow a repeatable **5-Step Diagnostic Loop**:

1. **Observe & Gather Clues**: What did the user change recently? Do fans spin? Are any motherboard Debug LEDs glowing? Are there error messages or beeps?
2. **Form a Hypothesis**: Based on the clues, pick the **most likely** single cause (e.g., *"The orange DRAM light is on and RAM was just upgraded, so a stick is probably unseated"*).
3. **Test One Variable at a Time**: Change **only one thing**, then test. Keep track of what you **ruled out** (e.g., *"Monitor cable is fine"*) vs. what is **relevant** (*"RAM latch is open"*).
4. **Isolate & Resolve**: Fix the confirmed fault safely (power unplugged first!).
5. **Verify Full Recovery**: Boot the PC, confirm the warning light clears, and verify the original symptom is completely gone.

A **symptom** is what the user sees, such as a black screen. A **fault** is a condition that helps cause the symptom, such as an unseated memory module. A **hypothesis** is an explanation you can test. Write it so it predicts something specific: “If the display cable is connected to an inactive output, moving it to the supported output should restore a signal.” This turns a guess into a way to gather evidence. You can reuse the method even when the first guess is wrong.

**Make the first observation repeatable.** Ask what the user was doing, what changed just before the fault, whether it happens every time, and whether any data needs protection. Ask for the exact error wording. “Windows shows No bootable device before the logo” gives more information than “the PC is broken.” If the fault happened once, record the conditions without repeatedly forcing the machine to fail. Stop when there are signs of electrical damage, unsafe temperatures, or possible drive failure and needed data on that drive.

**Worked example.** A desktop was moved to another desk. Its fans run, and the new monitor says No Signal.

1. Check whether the monitor is powered and shows its own menu. This is a safe external check, and it gives you evidence about the monitor.
2. Match the selected input to the connected cable. If you correct a wrong input and the picture returns, stop changing parts and verify normal startup.
3. If the input is correct, keep it constant and test one known-good cable in the same output path. Record the result. The failed swap reduces the likelihood that the cable is the cause under those conditions.
4. If the cable swap changes nothing, note the correct output and any motherboard debug indicator. A permanent DRAM indication after a RAM change may justify checking seating according to the manual. The clue points to a subsystem, so first isolate AC and use ESD precautions.
5. After a repair, repeat the original boot conditions. Check the display, firmware detection, and a normal restart. If the fault was intermittent, record what you did and how much testing you completed. One successful boot is progress and may not demonstrate long-term stability.

A **known-good** part is one that has been tested in a compatible setup. A spare from an unlabeled drawer does not meet that definition. When a test does not confirm a hypothesis, leave the equipment in a documented state before moving to the next test. Replacing a cable and reseating RAM at the same time can restore the system while hiding which action mattered. Working in order also makes it easier to reverse an ineffective change.

**Write a short service note.** Include the exact symptom, conditions, hypothesis, single change, outcome and next step. Distinguish a relevant finding from an eliminated possibility. A working monitor menu may rule out a dead display panel under the test conditions. It does not verify the full signal path from the PC. State the limits of your evidence rather than marking the entire graphics system healthy.

Sometimes the safest next step is to hand the job over. If a device has signs of liquid damage, you cannot verify an approved replacement, or important files are at risk, record the evidence and stop. Tell the next technician which connections or settings you changed. If a test was inconclusive because no known-good spare was available, write that down. A clear handover prevents someone from repeating unsafe tests and saves time when the right equipment becomes available.

**Practice (about 3 minutes).** Write two possible causes of “the PC shut off during a game.” Choose an observation that distinguishes them without opening the PSU. Then write one safe test and its predicted result. Exchange notes with a partner and ask whether they could repeat the test without guessing what you changed.

#### Quick Self-Check
1. **Why should you test only one change at a time when troubleshooting?**
   * **Answer**: One controlled change makes the result easier to interpret and reproduce.
2. **In the Troubleshooting Lab, what is the difference between a "Ruled out" finding and a "Relevant" finding?**
   * **Answer**: A ruled-out possibility lacks support under the conditions tested. A relevant finding helps narrow the investigation.

---

### Lesson 06.3 · Basic Hardware Troubleshooting: POST Failures & "Power On, No Display"
* **Module**: `Module 06 · Maintenance & Diagnostics`
* **Reading Time**: `10 minutes`
* **Interactive Lab Target**: **Troubleshooting Lab — Case #TS-002 (Unseated RAM)**

#### What is Happening? (The Problem in Plain English)
You sit down at your desk and push the computer's power button.
- The fans start whooshing inside the case.
- The colorful RGB lights turn on.
- But your monitor screen stays completely black and displays **"NO SIGNAL"**.

The fans and lights show that some power arrived. A display connection, memory seating, compatibility or another startup problem can still prevent a picture.

#### Real-World Analogy: How a PC Wakes Up
Think of a computer waking up like a student getting ready for school:
1. **Check Brain & Heart (CPU)**
2. **Grab School Backpack (RAM)** — *Halts right here if loose!*
3. **Open Eyes (Graphics Card / Monitor)**
4. **Put on Shoes & Walk Out Door (Load Windows / OS)**

The early hardware checks are called **POST (power-on self-test)**. The exact sequence depends on the system. Training or checking memory may take time on a first boot.

#### Why are the Fans Spinning if the PC is Broken?
> [!NOTE]
> **Common beginner trap:** *"The fans are spinning, so the computer must be working, right?"*
> **Answer:** **No!** Fans are simple electric motors. Just like a household fan plugged into a wall outlet spins the moment electricity arrives, computer fans spin immediately when power is supplied. A spinning fan only proves electricity is flowing—**it does not mean the computer's brain passed its morning checkup.**

#### Your Visual Clue Map: The Motherboard's "Traffic Lights"
Some motherboards provide debug LEDs to indicate the stage worth investigating. Other boards use sounds or numeric codes. Look up the labels, colors and timing in the exact model’s manual.

| Debug LED label | Color in this lab example | Check first |
| :---: | :---: | :--- |
| **CPU** | Red | CPU support, seating or the required EPS power lead |
| **DRAM** | Amber | Memory training, support, seating or slot choice |
| **VGA** | White | Problem with the graphics card or video output path |
| **BOOT** | Green | Storage detection or an appropriate boot entry |

In Lab Case #TS-002, the amber DRAM light points you toward the unlatched module. On real hardware, a label is a clue rather than a diagnosis. Brief indicators during startup can be normal. [ASUS Q-LED troubleshooting example](https://www.asus.com/me-en/support/faq/1042678/)

**Give a first boot time to train memory.** A new build or a change to RAM settings can produce a longer pause than an ordinary restart. Firmware may be checking how to communicate reliably with the new memory. Note how long the indicator remains on and follow your board manufacturer's guidance. Repeatedly cycling power while a normal first boot is in progress can hide the difference between a slow start and a genuine failure. Stop sooner if you see smoke, smell burning, or notice another safety hazard.

If reseating changes nothing, check the board's support list and the memory kit's exact model. With the PC safely isolated, the board manual may call for testing one compatible module in its preferred single-module slot. Keep that slot and the other settings constant if you compare the modules. A successful start with one module tells you that this configuration can start. It leaves open whether the second module, another slot, or a two-module setting is involved. Record which module and slot you used.

When a PC starts after a memory repair, open setup and read the detected capacity. Seeing a picture is a good sign, but a system can start with one of two modules still missing. Confirm the total matches the kit, restart normally, and ask for a memory stability test if freezes or crashes were part of the original symptom.

#### The 4 Detective Steps to Fix It
1. **Observe**. Check the monitor input and correct output port, then record any persistent debug label from outside the case.
2. **Step 2: Test One Thing** — Never pull out 5 parts at once. Change only one thing at a time.
3. **Choose the next check**. In the lab, the persistent DRAM label and unlatched slot suggest an unseated DIMM. On real hardware, isolate power before looking closely.
4. **Fix and verify**. Use the safe reseating procedure below if the evidence supports it, then confirm an image and the expected memory capacity.

#### Step-by-Step: How to Safely Reseat RAM
1. **Isolate power**. Shut down if possible, switch off the PSU if equipped, unplug AC, and follow the board’s residual-power instructions. Set up ESD protection.
2. **Open the Latches**: Push the plastic clip(s) at the end of the RAM slot outward.
3. **Check the Notch**: Line up the off-center gap (notch) on the bottom gold pins of the RAM stick with the plastic bump inside the slot.
4. **Seat evenly**. Hold the DIMM square and press evenly at the ends. Check that each moving latch locks and both ends sit fully in the slot.
5. **Test the result**. Reconnect after visual inspection. Follow the manufacturer’s training guidance and verify the picture and total memory capacity.

#### Beginner Troubleshooting Cheat Sheet
| Symptom | Possible indicator | Possible explanation | Safe next check |
| :--- | :---: | :--- | :--- |
| Fans spin, monitor has no signal | **DRAM** | Memory detection, training, seating or compatibility problem | Check the manual and isolate power before inspecting the DIMM |
| Fans spin, monitor has no signal | **VGA** | Graphics device or display path | Verify monitor input and the supported output before opening the case |
| Computer turns on and cuts out | Model-dependent | Power, cabling or protection fault | Keep power off and inspect required leads with instructor approval |
| Firmware shows a boot error | **BOOT** | Drive missing or no bootable entry | Check drive inventory separately from boot order |

**Practice (about 2 minutes).** Draw a four-column note for the symptom, the indicator label, one possible explanation and one safe next test. Fill it for a newly built PC whose fans spin and whose DRAM light remains on longer than its manual expects. Explain how you would distinguish a seating problem from an unsupported kit without moving two parts at once. Name the final checks that show both RAM capacity and startup have recovered.

#### 3 Golden Rules for Beginners
> [!CAUTION]
> 1. **Never Force Anything**: Computer parts fit like puzzle pieces. If the motherboard is bending dangerously, stop and check alignment.
> 2. **Electricity and Hands Don't Mix**: Never touch internal parts while the AC power cable is plugged into the wall.
> 3. **Use ESD protection**. Follow the approved bonding and handling steps before touching RAM or the CPU.

#### Direct Lab Integration: Troubleshooting Lab Scenario #TS-002
> [!TIP]
> **Experience This in the Troubleshooting Lab (`client/pages/troubleshooting.html`)**:
> Open the virtual PC side panel, spot the glowing orange DRAM debug light, inspect the unlatched RAM clip, click to reseat the RAM until it snaps shut, and watch POST succeed!

#### Quick Self-Check
1. **You turn on a newly built PC. The case fans spin, but the monitor says "No Signal". Does the spinning fan prove the computer passed POST?**
   * **Answer**: **No**—fans only prove raw electric power is arriving, not that the CPU or RAM passed POST.
2. **Which debug label points you toward memory in the lab?**
   * **Answer**: **DRAM**. The lab uses amber. Use the real board’s label and manual instead of relying on color.
3. **How do you know when a RAM stick is fully seated?**
   * **Answer**: The module sits fully and evenly, and all moving latches engage according to the slot design.

---

### Lesson 06.4 · Peripheral, Video Output & External Interface Fault Isolation
* **Module**: `Module 06 · Maintenance & Diagnostics`
* **Reading Time**: `10 minutes`
* **Interactive Lab Targets**: **Troubleshooting Lab — Case #TS-003 (Display Cable Mismatch) & Case #TS-004 (Missing CPU EPS 12V Cable)**

#### Fault Pattern 1: PC Boots & Plays Sound, But Screen is Black (Case #TS-003)
In Lab Case #TS-003, startup sound and a monitor with no signal point you toward the display path.
- **Lab cause**: The cable is plugged into a motherboard output that is inactive in the simulated build.
- **Lab fix**: Move the display cable to the supported output on the discrete card.

Treat startup sounds as evidence that the computer reached a later stage. They do not prove that the graphics card, cable, or monitor works. Start outside the case. Check that the display can show its own menu and is set to the correct input. Trace the cable end to end by hand or sight, and inspect both plugs. Note whether it is plugged into the motherboard panel or into a discrete graphics card. The right port depends on the processor's graphics capability, card, and firmware configuration.

Try a known-good short cable with the same type of connection where possible. Removing a dock or adapter from the path can simplify the test because it takes another device out of the circuit. Change one thing and record the result. If only one input on the display fails, try an approved alternate source with that input. If the monitor shows a firmware screen but loses picture only as the OS loads, investigate display mode or drivers after establishing a known-good connection. Keep in mind that some adapters work in only one direction.

#### Fault Pattern 2: Instant 1-Second Power Cutoff (Case #TS-004)
In Lab Case #TS-004, the fans twitch and the system immediately powers off.
- **Lab cause**: The required CPU EPS power lead is disconnected.
- **Lab fix**: Connect the specified EPS lead. On physical hardware, isolate AC and check the exact cable and connector first.

**Stop and isolate before checking inside.** A quick cut can be caused by protection, a missing required lead, a mechanical short, or another fault. The symptom does not identify a failed PSU. If you notice smoke, signs of overheating, damaged connectors, or a burning smell, keep the PC off and involve the instructor. Do not keep resetting a power supply that appears to trip. Never open its enclosure.

With AC disconnected and the system made safe, compare the manual with the CPU power connection near the socket. Check the cable label and whether the latch is fully seated. A 4+4 EPS plug and a 6+2 PCIe graphics plug serve different purposes. Use the exact cable approved for the PSU. Check the 24-pin main power and required graphics connections without substituting cables from a different modular unit. If the wiring is correct, inspect for loose screws and misplaced standoffs. Reconnect for one controlled test only after you can explain what you changed or checked. If it still cuts out, stop and escalate rather than trying many power cycles.

#### Isolating USB & External Peripherals
A shorted or power-hungry external USB device (damaged flash drive, frayed mouse cable, unpowered USB hub) can freeze POST or cause over-current warnings. Unplug **all** external USB devices except your keyboard and monitor to see if the PC boots cleanly, then plug devices back in one by one.

**Find the scope of a peripheral fault.** Disconnect nonessential external devices from a powered-down practice PC if you suspect the devices block startup. Keep the necessary display and input devices. A hub is a device that expands one USB connection into several, so a faulty hub or its supply may affect several peripherals at once. Try a known-good keyboard connected directly to an approved alternate port. Test the suspect device only if it is undamaged and you have a safe place to test it. Leave a frayed, wet, or visibly damaged device disconnected.

Add devices back one at a time and record which port was used. If the same device fails on more than one known-good port while other devices work, test the device or cable separately. If different devices fail on one port, inspect the port or the upstream connection. An over-current warning is a reason to stop and inspect the affected equipment, especially if a connector is bent or debris is visible. Do not keep plugging a known suspect back in.

**Practice (about 3 minutes).** Make three short triage cards for “startup sound but no video,” “fans twitch and power stops,” and “starting fails only with a USB hub attached.” For each, list an external observation, one safe test, and the result you expect if your initial hypothesis is correct. Identify which checks require AC isolation before reaching inside.

#### Quick Self-Check
1. **What external checks come first when you hear a startup sound but the monitor says "No Signal"?**
   * **Answer**: Check the monitor input and trace the cable to the supported output. In Lab Case **#TS-003**, the working output is on the dedicated graphics card.
2. **Which missing lead causes the quick power cutoff in Lab Case #TS-004?**
   * **Answer**: The CPU’s **EPS 12 V** power lead. Other faults can cause the same symptom on real hardware.

---

### Lesson 06.5 · Operating System Boot Loop, BSOD Analysis & System File Recovery
* **Module**: `Module 06 · Maintenance & Diagnostics`
* **Reading Time**: `10 minutes`
* **Interactive Lab Target**: **Troubleshooting Lab — Case #TS-005 (Storage Device Not Detected)**

#### Fault Pattern: "Reboot and Select Proper Boot Device" (Case #TS-005)
The screen appears, but firmware reports no suitable boot device. In Lab Case #TS-005 the drive is absent from the storage inventory.
- **Common Hardware Causes**:
  1. An **M.2 NVMe SSD** popped up at a 30° angle because its tiny retention screw came loose or was missing.
  2. A **SATA data or SATA power cable** slipped loose on a 2.5" SSD.
- **Common Firmware Cause**: Boot priority changed after a BIOS reset (or CSM/UEFI mismatch).
- **Lab fix**: Restore the simulated drive’s connection and verify detection in setup. On a physical PC, isolate AC and follow the manufacturer’s steps before touching internal parts.

**Find which stage is failing.** If firmware setup opens, the PC initialized enough hardware to show a menu. Check the storage inventory and the boot-entry list separately. A drive that is absent from both may have a connection, interface, slot, or device problem. A detected drive with no appropriate boot entry points to a different question. The boot order may be wrong or the OS boot files may be missing. Take notes or photographs of permitted settings before changing anything.

If the drive is missing, first confirm its expected port or slot and that it is a supported type. Use the machine's isolation and ESD steps before checking a cable or drive inside the case. A SATA SSD needs separate power and data. Check both ends of each connection as appropriate. An M.2 drive needs to sit securely in its supported slot with its retention hardware fitted at the correct length. Check any slot-sharing rules. Keep power off until loose screws have been found and removed. If the drive reappears, verify it again after a normal restart.

If firmware sees the drive, look for the intended boot entry such as Windows Boot Manager for a standard UEFI installation. A reset can change boot priority or mode. Avoid changing several firmware settings at once. If the drive contains files that matter, avoid formatting or reinstalling to see whether it helps. An intermittently detected drive, repeating I/O errors, or mechanical clicking from an HDD warrants protecting data and getting help before repeated tests.

#### Handling BSODs (Blue Screen of Death) & Boot Loops
If Windows starts loading and then crashes with a **BSOD** (Blue Screen of Death):
1. **Read the Stop Code** at the bottom of the screen (e.g., `INACCESSIBLE_BOOT_DEVICE`, `MEMORY_MANAGEMENT`, `VIDEO_TDR_FAILURE`).
2. **Enter Windows Recovery Environment (WinRE)** using the published recovery procedure or approved Windows media.
3. **Key Recovery Tools**:
   - **Safe Mode**: Loads Windows with minimal drivers—great for uninstalling a bad GPU driver or recent update.
   - **Startup Repair**: Checks for and can repair some common startup problems.
   - **System File Checker**: Checks protected Windows system files when run in the proper repair environment.

A Windows **stop code** describes the error Windows reported when it stopped. Save the exact message and note whether it began after an update or hardware change. The code suggests where to look; it does not prove a specific part has failed. If Windows reaches its sign-in screen, start with the publisher's Advanced startup or recovery instructions when appropriate. If it cannot boot, use available Windows Recovery Environment (WinRE) or approved installation media with the repair option. Avoid repeated forced shutdowns during updates or active writing. Obtain the authorized BitLocker recovery key before trying recovery options on an encrypted PC. [Microsoft Windows recovery environment](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-recovery-environment)

**Pick a tool based on the symptom.** Startup Repair addresses common issues that prevent Windows from starting. Safe Mode starts a smaller set of services and drivers, which can help check a suspected recent driver or update. System File Checker, run with the appropriate administrator access in a running Windows installation, checks protected Windows files. Microsoft may recommend DISM before SFC. Offline recovery has different target paths and options. Follow the correct instructions for that environment instead of assuming the usual command repairs the installed system from any prompt. [Microsoft System File Checker guidance](https://support.microsoft.com/en-us/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files)

Write down what each repair tried, restart normally, and check that the original symptom stays gone. Open a sample file and verify normal storage detection where safe. A system that boots once after recovery may still have an intermittent dependency. Keep the backup until the owner confirms the files and applications are available. Use reinstalling only after authorization and verification of what will be erased.

**Practice (about 3 minutes).** Compare three machines: one cannot see its SSD in setup, one sees the SSD but shows no boot entry, and one shows a Windows stop code. Give each a different first check. Include the recovery key and backup decision in your plan. Explain which of the three cases System File Checker could help investigate and why it cannot make a missing physical drive appear.

#### Quick Self-Check
1. **What two lists in firmware help separate a missing drive from a missing boot entry?**
   * **Answer**: Check the storage inventory first, then the boot entries. If the drive is absent, investigate the connection and support before trying OS recovery.
2. **Which Windows command checks and repairs corrupted core OS system files?**
   * **Answer**: **`sfc /scannow`**.

---

## 8. Canonical Troubleshooting Lab Scenarios & Architectural Guardrails

> [!IMPORTANT]
> ### Strict Architectural Guardrails
> 1. **Sole Authoritative Specification for `troubleshooting.html`**: The scenarios and evidence matrices below are the exclusive reference for implementing `client/pages/troubleshooting.html`, `client/js/troubleshooting/troubleshooting.js`, and `client/js/troubleshooting/faults.js`.
> 2. **Absolute Isolation**: These 5 scenarios belong **exclusively to Module 06 (Maintenance & Diagnostics)** and must never be reassigned to or referenced by Modules 01–05.
> 3. **Closed-Scope Boundary**: No ad-hoc scenarios outside **#TS-001 to #TS-005** are permitted.
> 4. **Wireframe Fidelity**: `troubleshooting.html` replicates `PC-CRAFT · Troubleshooting lab.png` with a two-column split (Left: 3D PC chassis + telemetry badge; Right: 4-phase step guide *1. Observe, 2. Test, 3. Diagnose, 4. Verify*, diagnostic tools bar, and diagnosis submission form; Bottom: real-time evidence table).

### The 5 Canonical Troubleshooting Labs

| Case ID | Lab Scenario Title | Originating Lesson | Core Fault Mechanism |
| :---: | :--- | :--- | :--- |
| **#TS-001** | Heavy Dust Clog & Thermal Cutoff | Lesson 06.1 | Thermal throttling / dust-clogged heatsink |
| **#TS-002** | Power on. No display. *(Featured)* | Lesson 06.3 | Unseated RAM / Amber DRAM debug LED |
| **#TS-003** | Black Screen (No Video Output) | Lesson 06.4 | Display cable plugged into motherboard instead of GPU |
| **#TS-004** | Instant 1-Second Power Cutoff | Lesson 06.4 | Missing 8-Pin CPU EPS 12V cable |
| **#TS-005** | OS Boot Failure / No Media | Lesson 06.5 | Disconnected / unseated M.2 NVMe SSD |

#### Scenario #TS-001: Heavy Dust Clog & Thermal Shutdown
- **Category**: `THERMAL & COOLING` · **Origin**: `Module 06 · Lesson 01` · **Time**: `10–12 minutes`
- **Student Intake**: *"My PC turns on, loads Windows, but shuts off abruptly after 5 minutes of gaming. The fans make a loud whine, and the side panel feels extremely hot."*
- **3D Telemetry & Visuals**: Fans at 100% duty cycle; CPU climbs past 98°C until thermal cutoff; thick grey dust carpet clogging CPU cooler fin stack.
- **Evidence Matrix**:
  - CPU Temperature Sensor → **99°C TjMax (Relevant)**
  - PSU 12V Rail → **Voltages stable within ATX ±5% (Ruled out)**
  - Dust filter & heatsink → **Heatsink fins 85% obstructed with debris (Relevant)**
- **Correct Diagnosis**: Severe heatsink dust blockage causing emergency thermal protection shutdown.
- **Next Action**: Remove cooler, clear dust with compressed air, re-apply thermal compound, and remount cooler.
- **Verification**: Cooler cleaned, CPU idle temp drops to 38°C, system runs stably without shutting down.

#### Scenario #TS-002: Power on. No display (Unseated RAM)
- **Category**: `POST & MEMORY` · **Origin**: `Module 06 · Lesson 03` · **Time**: `10–15 minutes`
- **Student Intake**: *"I upgraded my RAM yesterday. Now the fans spin, but the monitor stays blank. The computer worked before the upgrade. No operating system screen appears."*
- **3D Telemetry & Visuals**: Continuous fan spin; **DRAM Diagnostic LED illuminated Amber/Orange**; monitor shows `NO SIGNAL (HDMI 01)`; secondary DIMM latch open outward with stick slightly raised.
- **Evidence Matrix**:
  - Display check → **Monitor input and HDMI connection are correct (Ruled out)**
  - POST indicators → **DRAM diagnostic LED remains illuminated (Relevant)**
  - Visual inspection → **One RAM module has an unlocked retaining clip (Relevant)**
- **Correct Diagnosis**: RAM module not fully seated.
- **Next Action**: Reseat RAM, then run a POST check.
- **Verification**: RAM pressed into slot until latch snaps shut, DRAM LED turns off, system passes POST, display shows BIOS splash screen.

#### Scenario #TS-003: Video Output Fault (Display Cable Mismatch)
- **Category**: `GRAPHICS & DISPLAY PATH` · **Origin**: `Module 06 · Lesson 04` · **Time**: `8–10 minutes`
- **Student Intake**: *"I bought a new graphics card and installed it. The computer turns on, I hear the Windows chime through my speakers, but the screen is completely black with 'Check Signal Cable'."*
- **3D Telemetry & Visuals**: Fans normal; **BOOT LED glows green**; Windows chime plays; HDMI cable plugged into upper motherboard rear I/O instead of lower dedicated GPU port (CPU has no iGPU).
- **Evidence Matrix**:
  - POST Indicators → **Green BOOT LED illuminated; POST passed (Ruled out)**
  - Audio Output → **OS chime sounds; system fully running (Ruled out)**
  - Rear I/O Cable Inspection → **Display cable plugged into motherboard port instead of dedicated GPU port (Relevant)**
- **Correct Diagnosis**: Display cable plugged into motherboard video port while using a CPU without integrated graphics.
- **Next Action**: Move HDMI/DisplayPort cable to the dedicated graphics card port.
- **Verification**: Cable moved to lower PCIe GPU bracket, monitor detects signal, desktop displays immediately.

#### Scenario #TS-004: Instant Shutoff (Missing CPU EPS 12V Cable)
- **Category**: `POWER DELIVERY & WIRING` · **Origin**: `Module 06 · Lesson 04` · **Time**: `10–12 minutes`
- **Student Intake**: *"I replaced my power supply with a modular one. When I press the power button, the fans twitch for half a second, the RGB flashes once, and the machine immediately dies."*
- **3D Telemetry & Visuals**: 0.5-second power surge then immediate trip; Red CPU LED flashes 200ms; top-left motherboard 8-pin EPS 12V socket is empty.
- **Evidence Matrix**:
  - PSU 24-pin Test → **Power supply turns on normally and rails within spec (Ruled out)**
  - Short Circuit Check → **Motherboard standoffs correctly positioned (Ruled out)**
  - Motherboard Wiring → **8-pin EPS 12V CPU power connector is unpopulated (Relevant)**
- **Correct Diagnosis**: 8-pin EPS 12V auxiliary CPU power cable is unplugged.
- **Next Action**: Connect the 8-pin EPS power lead from the modular PSU to the top-left motherboard header.
- **Verification**: Cable locked in, fans remain spinning, system initiates POST without tripping.

#### Scenario #TS-005: OS Boot Failure (Storage Device Not Detected)
- **Category**: `STORAGE & BOOT DISK` · **Origin**: `Module 06 · Lesson 05` · **Time**: `8–10 minutes`
- **Student Intake**: *"The computer turns on and shows the manufacturer logo, but immediately opens a screen saying: 'Reboot and Select proper Boot device'."*
- **3D Telemetry & Visuals**: CPU, DRAM, and VGA LEDs pass; **BOOT LED solidly lit Green**; M.2 NVMe SSD popped up at a 30° angle due to missing retention screw.
- **Evidence Matrix**:
  - CPU & RAM POST → **All core POST tests pass (Ruled out)**
  - BIOS Boot Priority → **Boot menu empty; zero storage devices discovered (Relevant)**
  - Physical Drive Inspection → **M.2 NVMe SSD unlatched and popped up at 30° angle (Relevant)**
- **Correct Diagnosis**: M.2 SSD unseated from slot due to missing retention screw.
- **Next Action**: Insert M.2 SSD firmly into key-M slot, lay flat, and fasten with M.2 standoff screw.
- **Verification**: Drive fastened flat, BIOS detects SSD model, system boots cleanly into OS desktop.

### Data Model & Verification Schema for `troubleshooting.html`

```javascript
// client/js/troubleshooting/faults.js
// CANONICAL SCENARIO REGISTRY FOR troubleshooting.html
export const CANONICAL_SCENARIOS = {
  'TS-001': {
    id: 'TS-001',
    category: 'THERMAL & COOLING',
    title: 'Heavy Dust Clog & Thermal Shutdown',
    moduleOrigin: 'Module 06 · Lesson 01',
    intakePrompt: 'PC shuts off abruptly after 5 minutes of gaming with loud fan whine.',
    debugLed: 'NONE',
    initialState: { coolerClogged: true, cpuTemp: 99 },
    correctDiagnosis: 'DIAG_HEATSINK_CLOG',
    remediationAction: 'ACTION_CLEAN_REPASTE'
  },
  'TS-002': {
    id: 'TS-002',
    category: 'POST & MEMORY',
    title: 'Power on. No display.',
    moduleOrigin: 'Module 06 · Lesson 03',
    intakePrompt: 'I upgraded my RAM yesterday. Now fans spin, but monitor stays blank.',
    debugLed: 'DRAM_ORANGE',
    initialState: { ramSeated: false, latchOpen: true, displaySignal: false },
    correctDiagnosis: 'RAM module not fully seated',
    remediationAction: 'Reseat RAM, then run a POST check'
  },
  'TS-003': {
    id: 'TS-003',
    category: 'GRAPHICS & DISPLAY PATH',
    title: 'Video Output Fault (Cable Port Mismatch)',
    moduleOrigin: 'Module 06 · Lesson 04',
    intakePrompt: 'New GPU installed. Windows chime plays, but screen displays No Signal.',
    debugLed: 'BOOT_GREEN',
    initialState: { cableOnMotherboard: true, cableOnGPU: false },
    correctDiagnosis: 'Display cable plugged into motherboard video port instead of GPU',
    remediationAction: 'Move display cable to dedicated graphics card port'
  },
  'TS-004': {
    id: 'TS-004',
    category: 'POWER DELIVERY',
    title: 'Instant 1-Second Power Cutoff',
    moduleOrigin: 'Module 06 · Lesson 04',
    intakePrompt: 'Fans twitch for half a second, then computer dies immediately.',
    debugLed: 'CPU_RED_FLASH',
    initialState: { eps12vConnected: false },
    correctDiagnosis: '8-pin EPS 12V auxiliary CPU power cable is unplugged',
    remediationAction: 'Connect 8-pin EPS 12V cable to top-left motherboard header'
  },
  'TS-005': {
    id: 'TS-005',
    category: 'STORAGE & BOOT DISK',
    title: 'OS Boot Failure (Storage Device Not Detected)',
    moduleOrigin: 'Module 06 · Lesson 05',
    intakePrompt: 'Reboot and Select proper Boot device error on boot screen.',
    debugLed: 'BOOT_GREEN',
    initialState: { nvmePoppedUp: true, nvmeScrewed: false },
    correctDiagnosis: 'M.2 SSD unseated from slot due to missing retention screw',
    remediationAction: 'Insert M.2 SSD firmly and secure with retention screw'
  }
};
```

---

## 9. Building the Module 06 Troubleshooting Lab with Three.js Only

100% of the **PC-CRAFT Troubleshooting Lab** can be built using **Three.js alone** with standard Vanilla JavaScript—no external physics engines (Cannon.js/Rapier) or heavy game engines (Unity WebGL) are required, because hardware troubleshooting is **state-based** (e.g., `ramSeated: true/false`, `latchOpen: true/false`, `dramLedOn: true/false`).

| Lab Feature (Module 06) | How Three.js Handles It Alone | Three.js Method / API |
| :--- | :--- | :--- |
| **PC Chassis & Motherboard** | Loads 3D models or draws procedural meshes for chassis, motherboard, and parts | `THREE.GLTFLoader` or `THREE.BoxGeometry` |
| **Orange DRAM Warning Light** | Small cylinder mesh with glowing emissive material | `THREE.MeshStandardMaterial({ emissive: 0xffaa00, emissiveIntensity: 3.0 })` |
| **Clicking & Part Selection** | Shoots a ray from the mouse into the 3D scene to detect clicks | `THREE.Raycaster` & `raycaster.intersectObjects()` |
| **Zooming Into Motherboard** | Smooth camera transition between outer chassis and closeup | `OrbitControls` + camera position `lerp` |
| **Reseating RAM & Snapping Latches** | Animates `ramMesh.position.y` and `latchMesh.rotation.x` | `requestAnimationFrame` |
| **Sound Effects** | Plays audio when clips snap and POST succeeds | `new Audio('assets/sounds/click.mp3').play()` |

### Working Three.js Simulation Code (`client/js/troubleshooting/troubleshooting.js`)

```javascript
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const container = document.getElementById('troubleshooting-canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0e1726);

const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
camera.position.set(0, 4, 7);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2.1;

const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
scene.add(ambientLight);
const spotLight = new THREE.SpotLight(0xffffff, 2.5);
spotLight.position.set(5, 12, 6);
scene.add(spotLight);

const mobo = new THREE.Mesh(
  new THREE.BoxGeometry(4.5, 0.1, 4.5),
  new THREE.MeshStandardMaterial({ color: 0x13382c, roughness: 0.6 })
);
scene.add(mobo);

const cpuSocket = new THREE.Mesh(
  new THREE.BoxGeometry(1.4, 0.12, 1.4),
  new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 })
);
cpuSocket.position.set(-0.8, 0.05, -0.6);
scene.add(cpuSocket);

const ramSlot = new THREE.Mesh(
  new THREE.BoxGeometry(0.16, 0.18, 2.8),
  new THREE.MeshStandardMaterial({ color: 0x1e293b })
);
ramSlot.position.set(0.8, 0.08, 0);
scene.add(ramSlot);

const ledMat = new THREE.MeshStandardMaterial({
  color: 0x331500,
  emissive: 0xff8800,
  emissiveIntensity: 4.0
});
const dramLed = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.06, 16), ledMat);
dramLed.position.set(1.8, 0.08, -1.8);
scene.add(dramLed);

const ramStick = new THREE.Mesh(
  new THREE.BoxGeometry(0.08, 0.7, 2.6),
  new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.2 })
);
ramStick.position.set(0.8, 0.75, 0);
ramStick.name = 'ram_stick';
scene.add(ramStick);

const topLatch = new THREE.Mesh(
  new THREE.BoxGeometry(0.12, 0.2, 0.12),
  new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })
);
topLatch.position.set(0.8, 0.2, -1.35);
topLatch.rotation.x = -0.4;
scene.add(topLatch);

const labState = { powerConnected: true, ramSeated: false, postPassed: false };
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener('click', (event) => {
  const rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects([ramStick, topLatch]);
  if (intersects.length > 0 && !labState.ramSeated) reseatRam();
});

function reseatRam() {
  const targetY = 0.38;
  function animate() {
    if (ramStick.position.y > targetY) {
      ramStick.position.y -= 0.025;
      requestAnimationFrame(animate);
    } else {
      ramStick.position.y = targetY;
      topLatch.rotation.x = 0;
      labState.ramSeated = true;
      labState.postPassed = true;
      ledMat.emissive.setHex(0x000000);
      ledMat.color.setHex(0x222222);
      try { new Audio('../assets/sounds/latch_click.mp3').play(); } catch (e) {}
      const statusElement = document.getElementById('lab-status-banner');
      if (statusElement) {
        statusElement.textContent = '✓ RAM Reseated & Latched! DRAM LED Extinguished. POST Successful!';
        statusElement.className = 'status-success';
      }
    }
  }
  animate();
}

function animateLoop() {
  requestAnimationFrame(animateLoop);
  controls.update();
  renderer.render(scene, camera);
}
animateLoop();
```

---

## 10. Frontend HTML & CSS Implementation Blueprint (Modules 01–06)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PC-CRAFT · Module Learning</title>
  <link rel="stylesheet" href="../css/styles.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
</head>
<body class="bg-app text-main font-sans">
  <header class="app-header">
    <div class="header-container">
      <div class="brand-group">
        <a href="../index.html" class="brand-link">
          <div class="brand-text">
            <span class="brand-title">PC-CRAFT</span>
            <span class="brand-tagline">Build. Learn. Assess</span>
          </div>
        </a>
      </div>
      <nav class="main-nav">
        <a href="dashboard.html" class="nav-link">Overview</a>
        <a href="modules.html" class="nav-link active">Modules</a>
        <a href="simulation.html" class="nav-link">Assembly lab</a>
        <a href="troubleshooting.html" class="nav-link">Troubleshooting</a>
        <a href="quiz.html" class="nav-link">Quizzes</a>
      </nav>
    </div>
  </header>

  <div class="module-layout-container">
    <aside class="curriculum-sidebar">
      <div class="path-card">
        <span class="path-label">YOUR LEARNING PATH</span>
        <h2 class="path-title">Computer System Servicing</h2>
        <div class="progress-bar-wrapper">
          <div class="progress-bar-fill" style="width: 33%;"></div>
        </div>
        <div class="progress-meta">
          <span>2 of 6 modules completed</span>
          <span class="font-bold">33%</span>
        </div>
      </div>

      <div class="track-section">
        <span class="track-header">CORE CURRICULUM</span>
        <div class="module-item completed">
          <div class="item-status-icon check">✓</div>
          <div class="item-details">
            <h4 class="item-title">Occupational health & safety</h4>
            <span class="item-meta">3 lessons · Complete</span>
          </div>
        </div>
        <div class="module-item completed">
          <div class="item-status-icon check">✓</div>
          <div class="item-details">
            <h4 class="item-title">Computer hardware basics</h4>
            <span class="item-meta">4 lessons · Complete</span>
          </div>
        </div>
        <div class="module-item">
          <span class="module-badge">03</span>
          <div class="item-details">
            <h4 class="item-title">System unit assembly</h4>
            <span class="item-meta">5 lessons · Up next</span>
          </div>
        </div>
        <div class="module-item">
          <span class="module-badge muted">04</span>
          <div class="item-details">
            <h4 class="item-title">BIOS & operating systems</h4>
            <span class="item-meta">4 lessons · Locked</span>
          </div>
        </div>
        <div class="module-item">
          <span class="module-badge muted">05</span>
          <div class="item-details">
            <h4 class="item-title">Networking fundamentals</h4>
            <span class="item-meta">4 lessons · Locked</span>
          </div>
        </div>
        <div class="module-item in-progress expanded">
          <div class="module-header">
            <span class="module-badge active">06</span>
            <div class="item-details">
              <h4 class="item-title">Maintenance & diagnostics</h4>
              <span class="item-meta">5 lessons · Active (Troubleshooting Lab)</span>
            </div>
          </div>
          <ul class="sublesson-list">
            <li class="sublesson-item done">Preventive maintenance & cleaning</li>
            <li class="sublesson-item done">Universal diagnostic methodology</li>
            <li class="sublesson-item active">Basic hardware troubleshooting (POST & RAM)</li>
            <li class="sublesson-item">Peripheral & display fault isolation</li>
            <li class="sublesson-item">OS boot & recovery diagnostics</li>
          </ul>
        </div>
      </div>
    </aside>

    <main class="lesson-canvas">
      <div class="breadcrumb-bar">
        <nav class="breadcrumbs">
          <span>MODULES</span> / <span>MAINTENANCE & DIAGNOSTICS</span> / <span class="current">LESSON 03</span>
        </nav>
        <span class="save-status">✓ Progress saved</span>
      </div>
      <h1 class="lesson-title">Basic Hardware Troubleshooting: POST Failures & "Power On, No Display"</h1>
      <p class="lesson-lead">
        When a PC powers on with spinning fans but shows no display, the computer hasn't finished waking up. Learn how to spot the clues and fix it in four easy steps.
      </p>
      <div class="practice-cta-card">
        <div class="cta-text">
          <h3>Ready to put it into practice?</h3>
          <p>This lesson feeds directly into Troubleshooting Lab Scenario #TS-002.</p>
        </div>
        <a href="troubleshooting.html" class="btn btn-secondary">Open troubleshooting lab ↗</a>
      </div>
      <div class="lesson-footer-nav">
        <button class="btn btn-outline">← Previous lesson</button>
        <button class="btn btn-primary">Mark complete & continue →</button>
      </div>
    </main>
  </div>
</body>
</html>
```

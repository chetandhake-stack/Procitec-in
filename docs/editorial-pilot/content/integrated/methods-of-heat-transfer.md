---
figures:
  - src: /figures/switchboard-heat-transfer.jpg
    width: 1008
    height: 672
    alt: "A copper heat spreader coupled to a finned aluminium heat sink beside an axial fan"
    caption: "AI illustration. Heat crosses the mounting interface into the fins. Air moving along the channels carries some of that heat away, while the fin surfaces also exchange radiation with their surroundings."
editorialNotes: |-
  The example uses illustrative steady-state resistances. The effective sink-to-air value represents the stated test surroundings and airflow. [OpenStax · Conduction, convection and radiation](https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer) · [Rittal · Enclosure and process cooling](https://www.rittal.com/imf3/none/5_3079/Rittal_Enclosure_and_Process_Cooling_5_3079/) · [IEC TR 60890 · Assembly air-temperature-rise calculation and scope](https://webstore.iec.ch/en/publication/66007)
---

Before we go the methods of Heat Transfer lets first understand Temperature, Thermal Energy and Thermal Equilibrium:

Any Solid / Liquid / Gasious model of matter consist of particles which Vibrate, Translate – move from one location to another and Rotate about an imaginary axis. These motions give the particles kinetic energy. Temperature is a measure of the average amount of kinetic energy possessed by the particles in a sample of matter. The more the particles vibrate, translate and rotate, the greater the temperature of the object.

### Thermal Energy :

Thermal energy is produced when a rise in temperature causes atoms and molecules to move faster and collide with each other. The energy that comes from the temperature of the heated substance is called thermal energy.

### Differance between Themerature and Thermal Energy :

- Temperature is a measure of the average kinetic energy.
- Thermal energy is the total energy an object has due to the internal motions of its particles.

### Thermal equilibrium :

Two physical systems are in thermal equilibrium if there is no net flow of thermal energy between them when they are connected by a path permeable to heat.

A component is dissipating 60 W. Its temperature stops rising even though its heat sink is warmer than the air. Follow the heat from the component to the room to see what a fan can change.

## Why can the temperature stay steady while heat still flows?

If the board is operating at a steady load and rejects heat at the same rate it generates it, its temperatures can stabilise even though its components are warmer than the room. This is a <strong>steady state</strong>. In thermal equilibrium there is no net heat transfer between the bodies. A flat temperature trace on a loaded board is evidence of a balance, not proof that all its parts are at one temperature.

### Heat Transfer :

- Heat is a flow of energy from a higher temperature object to a lower temperature object.
- It is the temperature difference between the two neighboring objects that causes this heat transfer.
- The heat transfer continues until the two objects have reached thermal equilibrium and both are at the same temperature.

## Methods of Heat Transfer :

- There are 3 methods of Heat Transfer :
- <strong>Conduction </strong>is the transfer of heat energy by direct contact,
- <strong>Convection </strong>is the movement of heat by actual motion of matter;
- <strong>Radiation </strong>is the transfer of energy with the help of electromagnetic waves.

### Follow the watts from the component to the room

A component dissipating 60 W converts 60 joules of electrical energy into heat every second. Temperature describes the thermal state at a point. Internal energy depends on the amount and state of the material. Heat is energy transferred because of a temperature difference. A small hot contact and a cooler, heavy copper bar can therefore have very different temperatures and stored energies.

<table>
<thead>
<tr><th scope="col">Mechanism</th><th scope="col">Where to look in a switchboard</th><th scope="col">What changes the heat flow?</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Conduction</th><td>Through a device base, its interface and the metal heat sink.</td><td>Material, thickness, contact area and interface condition. A poorly seated mounting face adds thermal resistance.</td>
</tr>
<tr><th scope="row">Convection</th><td>Between the fin surfaces and the moving air.</td><td>Air velocity, channel geometry and temperature difference. Buoyancy drives natural circulation. A fan drives air in the direction set by its installation.</td>
</tr>
<tr><th scope="row">Radiation</th><td>Between surfaces that face one another, including a heat sink and an enclosure wall.</td><td>Surface emissivity, geometry and absolute temperatures. Radiation can cross empty space. The net exchange is from the hotter surface to the cooler one.</td>
</tr>
</tbody></table>

*Heat-transfer mechanisms and paths in a switchboard*

## Conduction :

- Conduction is process which enables direct transfer of heat through the matter, due to the difference in temperature, between adjacent parts of the object.
- When two objects are in direct contact with one another, there will be transfer of heat from the hotter object to the colder, it is due to conduction.
- The objects which permit heat to travel easily through them are called conductors.

## Convection :

- Convection is form of heat transfer, by movement of matter, that occurs in fluids (Liquid and Gas).
- Fluid’s molecules move freely from one place to another, It happens naturally or forcefully.
- Gravity plays great role in natural convection such that when the substance is heated from below, leads to the expansion of the hotter part.
- Due to buoyancy, the hotter substance rises as it is less dense and the colder substance replaces it by sinking at the bottom, due to high density, which when gets hot moves upward, and the process continues.
- In convection, on heating up the substance, it’s molecules disperse and moves apart.
- When the convection is performed forcefully, the substance is compelled to move upwards by any physical means such as fan.

## Radiation :

- In this process, the energy is transmitted through electromagnetic waves called as radiant energy.
- Hot objects generally emit thermal energy to cooler surroundings. Radiant energy is capable of travelling in the vacuum from its source to the cooler surroundings.
- This heat transfer does not require medium.
- It refers to the movement of heat in waves, as it does not need molecules to travel through.
- The object need not be in direct contact with one another to transmit heat.
- Colour, Surface orientation, etc. are some of the surface properties on which radiation depends.

### What can a fan change?

Consider a simplified path carrying 60 W from a device case through its mount and heat sink to the local air. In this example the case-to-sink resistance is 0.20 K/W and the effective sink-to-air resistance is 0.60 K/W. With inlet air at 35 °C, the estimated case temperature is <strong>35 + 60 × (0.20 + 0.60) = 83 °C</strong>.

Follow the same **60 W** from case to mount to sink to air. With inlet air at 35 °C and the fan reducing sink-to-air resistance from 0.60 to **0.35 K/W**, the case is 35 + 60 × (0.20 + 0.35) = **68 °C**. If the inlet reaches 45 °C, the case reaches **78 °C**. The cabinet still has to release that heat to its surroundings. [Check the assembly temperature rise](/assembly-temperature-rise/after/).

## Thermodynamics is the study of heat transfer and the changes related to it.

## Conduction is nothing but the heat transfer from the hotter part to the colder one. Convection is the heat transfer by up and down motion of the fluid. Radiation occurs when heat travels through empty space.

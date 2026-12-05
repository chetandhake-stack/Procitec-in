---
figures:
  - src: /figures/gas-laws-in-enclosures.jpg
    width: 1008
    height: 672
    alt: "A sealed laboratory flask with a pressure gauge beside a cabinet with low and high ventilation grilles"
    caption: "AI illustration. The flask holds a fixed amount of air. The cabinet can exchange air through its openings. The two systems respond differently to the same temperature change."
editorialNotes: |-
  [OpenStax Chemistry 2e · Gas-law relationships](https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law) · [NASA Glenn · Equation of state and absolute temperature](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/equation-of-state/) · [NIST CODATA · Molar gas constant](https://physics.nist.gov/cgi-bin/cuu/Value?r)
---

For understanding and designing solutions for conditions like Arc Flash, Heat Losss, Ventilation etc in Electrical Switchboard ASSEMBLY, we need to have basis understanding of GAS laws, as given bellow :

Air warms from 20 °C to 50 °C. In a sealed rigid vessel its pressure rises. In a freely vented cabinet air can leave. The difference starts with the boundary chosen for the calculation.

## What is fixed, and can air leave?

Use the ideal gas equation <strong>PV = nRT</strong> to relate absolute pressure P, volume V, amount of gas n and absolute temperature T. With pressure in pascals, volume in cubic metres and amount in moles, use R ≈ 8.314 J/(mol·K). Convert °C to kelvins by adding 273.15. A gauge reading measures pressure relative to its reference, so use the corresponding absolute pressure in the equation.

## Boyle’s law :

The volume(V) of a given mass of a gas is inversely related to pressure(P) when the temperature(T) is constant.

### PV = K, P=Pressure, V=Volume, K=Constant.

## Charles’s law :

The volume (V) of a given mass of a gas, at constant pressure (P), is directly proportional to its temperature (T).

### V/T = K, V=Volume, T=Temperature, K=Constant.

## Gay-Lussac’s law :

The pressure(P) of a given mass of a gas, at constant volume (V), is directly proportional to its temperature (T).

### P/T = K, P=Pressure, T=Temperatuer, K=Constant.

### Compare the same warming in two enclosures

In both rigid enclosures, dry air starts at 20 °C (293.15 K) and 101.3 kPa absolute. Compare the equilibrium states when the air reaches 50 °C (323.15 K).

In a **sealed, rigid enclosure**, volume and amount of dry air stay fixed. Warming from 293.15 K to 323.15 K raises pressure from 101.3 to about **111.7 kPa absolute**.

In a **freely vented, rigid enclosure**, volume stays fixed and pressure equalises with the surroundings. At equilibrium the remaining amount is 293.15 ÷ 323.15 ≈ **90.7%** of the starting amount. Sizing vents for a transient also requires the heat input and the flow resistance of the vent path.

## Avogadro’s law :

The volume occupied by an ideal gas is directly proportional to the number of molecules of the gas present in the container.

### V = n, V=Volume, n=number of Mole

### Which gas-law shortcut fits?

<table>
<thead>
<tr><th scope="col">Relationship</th><th scope="col">What stays fixed</th><th scope="col">Result</th>
</tr>
</thead>
<tbody>
<tr><th scope="row">Boyle</th><td>Amount and temperature</td><td>PV is constant.</td>
</tr>
<tr><th scope="row">Charles</th><td>Amount and pressure</td><td>V/T is constant.</td>
</tr>
<tr><th scope="row">Pressure–temperature (Gay-Lussac)</th><td>Amount and volume</td><td>P/T is constant.</td>
</tr>
<tr><th scope="row">Avogadro</th><td>Pressure and temperature</td><td>V/n is constant.</td>
</tr>
</tbody></table>

*Gas-law relationships and the quantities held constant*

For the same fixed amount of ideal gas in two states, the combined gas law gives P₁V₁/T₁ = P₂V₂/T₂. Use the full ideal gas equation when the amount changes. Avogadro’s proportionality does not make a numerical volume equal to a number of moles.

## Combined Gas Law :

## PV=nRT,

### P=Pressure, V=Volume, n=number of Mole, R=Gas Constant, T=Temperature.

### What does a cabinet designer need beyond PV = nRT?

To size normal ventilation, establish equipment losses, allowable air-temperature rise and the airflow available through the actual inlet, filters and outlet. An ingress-protection rating alone does not establish a gas-tight volume. A rapid internal electrical fault involves energy release, nonuniform heating and transient flow. A sealed-flask estimate cannot establish a pressure rating or relief design for switchgear. <a href="/arc-blast/after/">Read how internal arc pressure is assessed in switchgear</a>.

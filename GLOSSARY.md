# Orimagi

A Home Assistant dashboard with the features of Origami and the look of 1990s anime console screens.

## Language

### Look

**Theme**:
One of the three looks, Original, Modern or Mono. A theme sets color, type and finish, never shape or size.
_Avoid_: Mode, skin, variant

**Frame**:
The 2px line around a card, a key or a panel that marks its edge.
_Avoid_: Border, ring, outline

**Glow**:
The light around something active or floating. Only Original has it.
_Avoid_: Shadow, bloom, halation

**Live**:
A value or control that is current or active, shown in the accent color.
_Avoid_: Highlighted, primary

**Nominal**:
The state of something that works as it should, with nothing to do.
_Avoid_: OK, success, normal

**Alarm**:
A state that needs attention now. The alert color is kept for it.
_Avoid_: Error, danger, warning

**Readout**:
A measured value set in the theme's readout type, such as a temperature.
_Avoid_: Number, stat

**Label**:
Short text that names a control or a group, set in uppercase. An entity's own name is not a label.
_Avoid_: Caption, title

### Structure

**Module**:
A Bubble Card module that gives cards a look or a behavior. Every module needs Base.
_Avoid_: Plugin, component

**Part**:
One feature of the dashboard in its own folder, which works without the others.
_Avoid_: Feature, widget, section

**Key**:
A control on a card that takes a tap.
_Avoid_: Button, except for the module of that name

**Tray**:
The shared field that holds a group of keys on a card.
_Avoid_: Toolbar, button group

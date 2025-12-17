# Event Handling

- events - actions taken by the user (mouse events, keyboard events, browser events, etc)
- event listeners - 'listen' for a specific event event to occur, THEN run their associated function (event handlers)
- event handlers - functions that run, when an event is triggered
- `node.addEventListener(event, eventHandler, {capture: true})` - method to add an event to a DOM element node, optional options object to change from bubbling to caturing events
- `node.removeEventListener(event, eventHandler)` - method to remove event
    -   if you plan to remove an event it must have a NAMED (not anonymous) event handler function


## Event Cycle
-   bubbling - start where the event occured then flow up through the parents to the document
-   capturing - starts at the document and slowly zooms in towards the target where the event occured
-   Event Delegation - process in which single event listener can be used accross multiple elements
    -   in short: give a parent element a eventListener and it will (most likely) be able to be used by the children (strike through example)
-   `event.stopPropagation()` - prevents / isolated evenlisteners so nested events dont fire off at the same time, if we dont want them to. 
    -   Mitigate the effects of event bubbling

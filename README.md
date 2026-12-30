# shift-rota

Fills the week's shifts from the staff list and prints the rota for the wall.

## Run

    node src/main.js data/week.json

The input has `staff` (name, days they can't work, maximum shifts) and `shifts`
(day, label, start, end, how many people).

Shifts are handed to whoever has had the fewest so far. Nobody gets two shifts
on one day. Any shift we can't fill is listed under the rota.

Anyone left with less than 11 hours between shifts is listed so you can swap them.

## Test

    npm test

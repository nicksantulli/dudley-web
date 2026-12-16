// One illustrative order. Every change stays in the browser.
export const order = [
  {
    slug:'quote', area:'Sales', shot:'switchboard', agent:'Sales agent',
    stages:['In stock','Unit price','Quote'],
    change:'Try 10% off', reset:'Use list price',
    states:[
      {headline:'“Can I get sixty by five?”',summary:'Your sales agent finds all 60 brackets in stock and drafts a $1,500 quote. You can stay on the call.',trail:['60 brackets','$25.00','$1,500']},
      {headline:'“Can you do ten percent off?”',summary:'That’s above the rep’s 5% limit. The agent prepares a $1,350 draft for a manager to approve before anyone offers that price.',trail:['60 brackets','$22.50','$1,350']}
    ],
    link:'#delivery',label:'Check delivery'
  },
  {
    slug:'delivery', area:'Delivery', shot:'dispatch', agent:'Dispatch agent',
    stages:['Packed by','Pickup','Transport'],
    change:'Move pickup to 2 pm',reset:'Use the 3 pm truck',
    states:[
      {headline:'There’s room on the truck.',summary:'The dispatch agent checks the dock schedule. The driver can deliver all 60 by five. The rep gets a route to confirm.',trail:['2:30 pm','3 pm','$60']},
      {headline:'The truck leaves too soon.',summary:'The boxes won’t be ready. The agent finds a courier who can make it by five and asks dispatch to approve the extra $120.',trail:['2:30 pm','Courier','$180']}
    ],
    link:'#reporting',label:'See the numbers'
  },
  {
    slug:'reporting', area:'Margin', shot:'divide', agent:'Finance agent',
    stages:['Quote','Costs','Left over'],
    change:'Double the ad cost',reset:'Reset ad cost',
    states:[
      {headline:'What would we keep?',summary:'The agent checks the quote against parts, delivery and the ad that brought in the order. Here’s what’s left before overhead.',trail:['$1,500','$1,050','$450']},
      {headline:'The same sale costs more.',summary:'The ad cost went from $90 to $180. The agent shows how much of the quote is left before overhead.',trail:['$1,500','$1,140','$360']}
    ],
    link:'/services/growth-analysis/',label:'Growth analysis'
  }
] as const;
export type OrderStep = typeof order[number];

// Sample order. Changes are local to this page.
export const order = [
  {
    slug:'quote', area:'Sales', shot:'switchboard', agent:'Sales agent',
    stages:['In stock','Unit price','Quote'],
    change:'With a 10% discount', reset:'At full price',
    states:[
      {headline:'“Can we get 60 by five?”',summary:'The sales agent finds 60 brackets in stock and drafts a $1,500 quote. Dispatch still has to confirm the delivery time.',trail:['60 brackets','$25.00','$1,500']},
      {headline:'The discount needs approval.',summary:'The customer wants 10% off. The rep can offer up to 5%. The agent routes the $1,350 quote to a manager.',trail:['60 brackets','$22.50','$1,350']}
    ],
    link:'#delivery',label:'See the delivery plan'
  },
  {
    slug:'delivery', area:'Delivery', shot:'dispatch', agent:'Dispatch agent',
    stages:['Packed by','Pickup','Transport'],
    change:'With a 2 pm pickup',reset:'With a 3 pm pickup',
    states:[
      {headline:'There’s room on the truck.',summary:'The dispatch agent finds a 3 pm pickup that can reach the customer by five. The driver can confirm the route.',trail:['2:30 pm','3 pm','$60']},
      {headline:'A courier can still make it.',summary:'A 2 pm truck leaves before the boxes are ready. The agent finds a courier and asks dispatch to approve the extra $120.',trail:['2:30 pm','Courier','$180']}
    ],
    link:'#reporting',label:'See what’s left'
  },
  {
    slug:'reporting', area:'Margin', shot:'divide', agent:'Finance agent',
    stages:['Quote','Costs','Left over'],
    change:'With $180 in ads',reset:'With $90 in ads',
    states:[
      {headline:'What’s left of the sale?',summary:'The finance agent brings the quote and costs together. The amount left still needs to cover overhead.',trail:['$1,500','$1,050','$450']},
      {headline:'An extra $90 went to ads.',summary:'The ad bill doubled. The rep sees how much is left before overhead, including the current price and delivery cost.',trail:['$1,500','$1,140','$360']}
    ],
    link:'/services/growth-analysis/',label:'Explore growth analysis'
  }
] as const;
export type OrderStep = typeof order[number];

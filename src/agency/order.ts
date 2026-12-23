// Sample order. Changes are local to this page.
export const order = [
  {
    slug:'quote', area:'Sales', shot:'switchboard', agent:'Sales agent',
    stages:['In stock','Unit price','Quote'],
    change:'With a 10% discount', reset:'At full price',
    states:[
      {headline:'"Can we get 60 by five?"',summary:'While your customer is on the line, the agent checks stock and drafts a $1,500 quote. Dispatch still needs to confirm delivery.',trail:['60 brackets','$25.00','$1,500']},
      {headline:'The discount needs approval.',summary:'Your customer asks for 10% off. You can offer up to 5%, so the agent sends the $1,350 quote to a manager for review.',trail:['60 brackets','$22.50','$1,350']}
    ],
    link:'#delivery',label:'Check delivery'
  },
  {
    slug:'delivery', area:'Delivery', shot:'dispatch', agent:'Dispatch agent',
    stages:['Packed by','Pickup','Transport'],
    change:'With a 2 pm pickup',reset:'With a 3 pm pickup',
    states:[
      {headline:'The 3 pm truck can make it.',summary:'Your order will be packed by 2:30. The agent finds a pickup that can reach the customer by five, pending driver confirmation.',trail:['2:30 pm','3 pm','$60']},
      {headline:'A courier can still make it.',summary:'The truck leaves before your order is ready. The agent finds a courier that can make it by five and asks dispatch to approve the extra $120.',trail:['2:30 pm','Courier','$180']}
    ],
    link:'#reporting',label:'See what’s left'
  },
  {
    slug:'reporting', area:'Margin', shot:'divide', agent:'Finance agent',
    stages:['Quote','Costs','Left over'],
    change:'With $180 in ads',reset:'With $90 in ads',
    states:[
      {headline:'What’s left of the sale?',summary:'See how a discount or a faster delivery changes what you keep. The amount left after parts, delivery and ads still has to cover overhead.',trail:['$1,500','$1,050','$450']},
      {headline:'An extra $90 went to ads.',summary:'Your ad bill doubled. The new balance includes your latest price and delivery choice, before overhead.',trail:['$1,500','$1,140','$360']}
    ],
    link:'/services/growth-analysis/',label:'Compare ad costs'
  }
] as const;
export type OrderStep = typeof order[number];

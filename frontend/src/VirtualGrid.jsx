import { useState,useEffect } from "react";

const rowHeight=40;
const visibleRows=50;

export default function VirtualGrid({data,setScrollIndex}){

const [scrollTop,setScrollTop]=useState(0);
const [rows,setRows]=useState([]);

useEffect(()=>{
setRows(data);
},[data]);

const start=Math.floor(scrollTop/rowHeight);
const end=start+visibleRows;

const visible=rows.slice(start,end);

const totalHeight=rows.length*rowHeight;

function handleScroll(e){

const top=e.target.scrollTop;
setScrollTop(top);

setScrollIndex(Math.floor(top/rowHeight));

}

return(

<div
data-test-id="grid-scroll-container"
style={{height:"600px",overflowY:"scroll"}}
onScroll={handleScroll}
>

<div style={{height:totalHeight,position:"relative"}}>

<div
data-test-id="grid-row-window"
style={{
position:"absolute",
transform:`translateY(${start*rowHeight}px)`
}}
>

{visible.map(row=>(

<div
key={row.id}
data-test-id={`virtual-row-${row.id}`}
style={{
height:rowHeight,
display:"grid",
gridTemplateColumns:"80px 250px 200px 120px"
}}
>

<span>{row.id}</span>
<span>{row.date}</span>
<span>{row.merchant}</span>
<span>${row.amount}</span>

</div>

))}

</div>

</div>

</div>

);

}
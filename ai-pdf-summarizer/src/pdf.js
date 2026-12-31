function chunks(pages,size){const out=[];for(let i=0;i<pages;i+=size)out.push([i+1,Math.min(pages,i+size)]);return out;} module.exports={chunks};

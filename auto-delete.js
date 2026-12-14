const CLOUD_NAME = "sk64pi3h";
const API_KEY = "124572751952693";
const API_SECRET = "e2mN70fd_Q4z6w9l7r1QGRIt4sk";
const HARI = 60;
const auth = Buffer.from(API_KEY+":"+API_SECRET).toString("base64");
async function listResources(type){
  let next=null, all=[];
  do{
    let url=`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/resources/${type}?max_results=500`+(next?`&next_cursor=${next}`:"");
    let res=await fetch(url,{headers:{Authorization:`Basic ${auth}`}});
    let j=await res.json();
    all=all.concat(j.resources||[]);
    next=j.next_cursor;
  }while(next);
  return all;
}
async function hapus(type,publicId){
  await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/resources/${type}/${encodeURIComponent(publicId)}`,{method:"DELETE",headers:{Authorization:`Basic ${auth}`}});
  console.log("Hapus:",publicId);
}
(async()=>{
  const batas=Date.now()-(HARI*24*60*60*1000);
  for(let type of ["image","video","raw"]){
    let list=await listResources(type);
    for(let f of list){
      if(new Date(f.created_at).getTime()<batas) await hapus(type,f.public_id);
    }
  }
  console.log("Selesai bro");
})();

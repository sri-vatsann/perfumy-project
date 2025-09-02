import React from 'react'
const prod =[
  {
    href:"https://imgs.search.brave.com/0nLchE4b8SgUS7l5S9El4G4P8mM5tZS9XCNwomqRRIU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjE3/MTAwNzU5My9waG90/by9sdXh1cnktcGVy/ZnVtZS1ib3R0bGUt/bW9ja3VwLTNkLWls/bHVzdHJhdGlvbi1y/ZW5kZXIud2VicD9h/PTEmYj0xJnM9NjEy/eDYxMiZ3PTAmaz0y/MCZjPUdnMjFVVHJB/a3EycnRZM0llTjVM/UHBtRHN0ckQ0NUp5/dk1KQV9ydTBYdjg9",
    desc:"Fogg Wood Extreme, Eau De Perfum, Long Lasting Perfume, 100ml",
  },
  {
    href:"https://imgs.search.brave.com/EhG2r8toiWha1x0rOVOZgUvEQTr9B-ULlzk7XcYDJ5o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTMy/NjU3MDkxMi9waG90/by9nbGFzcy1ib3R0/bGUtb2YtcGVyZnVt/ZS1vbi1nb2xkZW4t/c2lsay1iYWNrZ3Jv/dW5kLmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz1yWndtZDRr/czhUam1nS09sa1ZK/cWIxX0Eyby00NHky/bERZQ2dvOHZrXzFj/PQ",
    desc:"Fogg Wood Extreme, Eau De Perfum, Long Lasting Perfume, 100ml",
  },
  {
    href:"https://imgs.search.brave.com/_CYAVj_SCUFe1zba4RYaNIOdDom25QOeJFHbevjNzRs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE1LzU1LzMyLzgw/LzM2MF9GXzE1NTUz/MjgwODVfalJ6eGQ4/SjI0Szk2azFESUhL/bGczM29iZDlDN2Z0/OTEuanBn",
    desc:"Fogg Wood Extreme, Eau De Perfum, Long Lasting Perfume, 100ml",
  }
]

const Products = () => {
  return (
    <div className='mt-10 flex mx-30 border-2  text-center'>
      {prod.map((links, index) => (
        <div key={index} className=' p-2 flex flex-col justify-center items-center border-x-1 hover:bg-black hover:text-white'>
          <img src={links.href} alt=""  className='w-30 h-30 rounded-sm'/>
          <p>{links.desc}</p>
        </div>
      ))}
    </div>
  )
}

export default Products
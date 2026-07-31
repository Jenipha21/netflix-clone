// import React, { useEffect, useState } from 'react'
// import back from '../../assets/back_arrow_icon.png'
// import './Player.css'
// import { useNavigate, useParams } from 'react-router-dom'

// const Player = () => {
//   const {id}=useParams();
//   const navigate= useNavigate();

//   const [apiData, setApiData]= useState({
//     name:"",
//     key:"",
//     published_at:"",
//     typeof:""
//   })

 

// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: import.meta.env.VITE_AUTHORIZATION
//   }
// };

// useEffect(()=>{
// fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
//   .then(res => res.json())
//   .then(res => setApiData(res.results[0]))
//   .catch(err => console.error(err));

// },[])


//   const videoSrc = apiData.key
//     ? `https://www.youtube.com/embed/${apiData.key}?autoplay=1&mute=0&playsinline=1`
//     : '';

//   return (
//     <div className='player'>
//       <img src={back} alt="" onClick={()=>{navigate(-2)}} className='back' />
//       <iframe
//         src={videoSrc}
//         width='90%'
//         height='90%'
//         title='trailer'
//         allow='autoplay; encrypted-media'
//         allowFullScreen
//         controls
//       />
//       <div className="playerinfo">
//         <p>{apiData.published_at.slice(0,10)}</p>
//         <p>{apiData.name}</p>
//         <p>{apiData.type}</p>
//       </div>
      
//     </div>
//   )
// }

// export default Player
// ...existing code...
import React, { useEffect, useState } from 'react'
import back from '../../assets/back_arrow_icon.png'
import './Player.css'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [apiData, setApiData] = useState(null)

  const token = import.meta.env.VITE_AUTHORIZATION
  const apiKey = import.meta.env.VITE_TMDB_API_KEY

  const urlBase = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`
  const url = apiKey ? `${urlBase}&api_key=${apiKey}` : urlBase

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      ...(token ? { Authorization: token.startsWith('Bearer') ? token : `Bearer ${token}` } : {})
    }
  }

  useEffect(() => {
    if (!token && !apiKey) {
      console.error('Set VITE_AUTHORIZATION or VITE_TMDB_API_KEY in .env')
      return
    }

    fetch(url, options)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(res => {
        setApiData(res?.results?.[0] ?? null)
      })
      .catch(err => {
        console.error('Failed to load videos:', err)
        setApiData(null)
      })
  }, [id, token, apiKey])

  const videoSrc = apiData?.key ? `https://www.youtube.com/embed/${apiData.key}?autoplay=1&mute=0&playsinline=1` : null

  return (
    <div className='player'>
      <img src={back} alt="" onClick={() => { navigate(-2) }} className='back' />
      {videoSrc && (
        <iframe
          src={videoSrc}
          width='90%'
          height='90%'
          title='trailer'
          allow='autoplay; encrypted-media'
          allowFullScreen
          controls
        />
      )}
      <div className="playerinfo">
        <p>{apiData?.published_at ? apiData.published_at.slice(0, 10) : ''}</p>
        <p>{apiData?.name ?? ''}</p>
        <p>{apiData?.type ?? ''}</p>
      </div>
    </div>
  )
}

export default Player
// ...existing code...

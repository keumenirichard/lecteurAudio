import { useEffect, useRef, useState } from "react"

const useAudioMusicPlayer=(audioSrc)=>{
    const [isPlaying, setIsPlaying]=useState(false)
    const [duration, setDuration]=useState(0)
    const [currentTime, setCurrentTime]=useState(0)
    const audioRef=useRef(new Audio(audioSrc))
    
 console.log(audioRef)
    useEffect(()=>{
        const audio=audioRef.current;
       
        const updateCurrentTime=()=>setCurrentTime(audio.currentTime)
        const updateDuration=()=>setDuration(audio.duration)
      
        audio.addEventListener('timeupdate',updateCurrentTime)
        audio.addEventListener('loadedmetadata',updateDuration)
        return()=>{
         audio.removeEventListener('timeupdate',updateCurrentTime)
         audio.removeEventListener('loadedmetadata',updateDuration)
        }

    },[])
    const play=()=>{
        audioRef.current.play()
        setIsPlaying(true)
    }
     const pause=()=>{
        audioRef.current.pause()
        setIsPlaying(false)
    }
    const formatTime=(seconds)=>{
        const minutes=Math.floor(seconds/60)
        const second=Math.floor(seconds%60)
        return(
            `${minutes}:${second<10?'0':''}0${second}`
        )
    }
    return{
        isPlaying,
        currentFormatTime:formatTime(currentTime),
        currentTime,
        Formatduration:formatTime(duration),
        duration,
        play,
        pause
    }
        
       
    
}
export default useAudioMusicPlayer
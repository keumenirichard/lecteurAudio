import useAudioMusicPlayer from "../../Hooks/useAudioMusicPlayer"
import styles from "./Music.module.css"
const Music=()=>{
    const{isPlaying,duration,currentFormatTime, Formatduration, currentTime,play, pause }=useAudioMusicPlayer('./Audio/song.mp3')
    return(
        <div className={styles.container}>
           <button className={styles.primaryBtn} onClick={isPlaying? pause:play}>{isPlaying?'pause':'play'}</button>
           <div className={styles.btn}><span>{currentFormatTime}</span>/<span>{Formatduration}</span></div>
            
            <progress className={styles.progressBar} value={currentTime} max={duration}/>
        </div>
    )
}
export default Music
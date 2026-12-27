import Image from 'next/image'
import portrait from '../../../public/home-portrait.jpg'
import styles from './home.module.css'

export default function Portrait() {
  return (
    <Image
      src={portrait}
      alt="Tom, smiling, in a dark zip-neck jumper"
      sizes="84px"
      loading="eager"
      className={`${styles.portrait} size-[84px] rounded-2xl border-2 border-white object-cover object-[50%_30%]`}
    />
  )
}

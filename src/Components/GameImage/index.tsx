import { useState } from 'react'

interface Props {
    name: string | null
    src: string
    width?: number
    height?: number
}

// Ảnh game: lazy load bằng trình duyệt, nếu link ảnh Steam lỗi thì hiện khung tên game thay vì ảnh vỡ
const GameImage = ({ name, src, width, height }: Props) => {
    const [failed, setFailed] = useState(false)

    if (failed) {
        return <div className="game_image_fallback">{name ?? ''}</div>
    }

    return (
        <img
            alt={name ?? ''}
            src={src}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
        />
    )
}

export default GameImage

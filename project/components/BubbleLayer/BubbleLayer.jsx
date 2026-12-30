import styles from "./BubbleLayer.module.css";

const ROW = 4;
const COL = 6;

export default function BubbleLayer(){
    return(
        <>
            <div className={styles.layer}>
                {
                    Array.from({length : ROW * COL}, (_, i) => (
                        <div className = {styles.bubble}
                            key={i}
                            style={{
                                top: `${((i / COL) / (ROW - 1)) * 100}%`,
                                left: `${((i % COL) / COL) * 100}%`,
                            }}
                            >
                        </div>
                    ))
                }
                

            </div>
        </>
    )
}
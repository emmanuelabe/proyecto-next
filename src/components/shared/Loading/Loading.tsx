import {LoadingProps} from "./Loading.types";
import styles from "./Loading.module.scss"
import { LoaderCircle } from 'lucide-react';
import {cn} from "@/lib/utils"

export function Loading(props: LoadingProps) {
    const {full} = props
    
    return (
        <div className={cn(styles.content, full && styles.fullContent)}>
            <LoaderCircle className={styles.spinner} />
            <p>Cargando</p>
        </div>
    )
}

import styles from "./TaskList.module.css"

const TaskList = () => {
    return (
        <ul className={styles.titleMessage} id="message">
            <li className={styles.itemLista}>Tarefa: Comer - Prioridade: Baixa - Status: Pendente
                <button className={styles.removeTarefa}>Deletar</button>
            </li>
        </ul>
    )
}

export default TaskList
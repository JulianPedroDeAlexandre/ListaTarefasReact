import styles from "./TaskIten.module.css"

const TaskIten = ({children}) => {
    return (
        <section className={styles.taskListSection}>
            <h2 className={styles.titleTask}>Tarefas</h2>
            <div className={styles.containerButtonsTwo}>
                <button className={styles.btCompleted} id="completed">Concluídas</button>
                <button className={styles.btPending} id="pending">Pendentes</button>
                <button className={styles.btAll} id="all">Todas</button>
            </div>
          {children}
        </section>
    )
}

export default TaskIten
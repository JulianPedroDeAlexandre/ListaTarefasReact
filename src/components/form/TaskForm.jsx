import styles from "./TaskForm.module.css"

const TaskForm = () => {
    return (
        <section className={styles.taskinputsection}>
            <form className={styles.formtask} action="#">
                <label htmlFor="task">Nome da tarefa</label>
                <input id="task" type="text" autoComplete="off" />
                <label htmlFor="priority">Prioridade</label>
                <select name="prioridade" id="priority">
                    <option value=""></option>
                    <option value="baixa">baixa</option>
                    <option value="média">media</option>
                    <option value="alta">alta</option>
                </select>
                <div className={styles.containerbutton}>
                    <button className={styles.btadd} id="add">Adicionar</button>
                    <button className={styles.btdeletall} id="deletAll">Deletar tarefas</button>
                </div>
            </form>
        </section>
    );
};

export default TaskForm
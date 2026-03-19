import styles from './TagElement.module.css';

function TagElement({ tagData, isSelected, onClick }) {
    return (
        <>
            <p className={styles.tag} onClick={onClick} style={isSelected ? { scale: '1.05', filter: `saturate(5)` } : { scale: '1', filter: `saturate(2)`}}>{tagData.name}</p>
        </>
    );
}

export default TagElement;
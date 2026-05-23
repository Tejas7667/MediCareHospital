import React from 'react';
import styles from './SecondHealthcareText.module.css';
import { Link } from 'react-router-dom';

const SecondHealthcare = () => {
    let link;
    if (localStorage.role === 'DOCTOR'){
        link = '/doc-home-page';
    }else if (localStorage.role === 'PATIENT'){
        link = '/patient';
    }else if(localStorage.role === 'ADMIN'){
        link = '/admin';
    }
    return (
        <Link to={link}>
            <span className={styles.sechealthcare}>Healthcare</span>
        </Link>
    );
};

export default SecondHealthcare;


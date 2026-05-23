import React, { useState } from 'react';
import styles from './AIAssistant.module.css';
import AnimatedInput from '../../../Components/AnimatedInput/AnimatedInput';
import { aiApi } from '../../../Api/doctor/aiApi';


const AIAssistant = () => {
    const [aiFormData, setAiFormData] = useState({
        symptoms: '',
        sex: '',
        age: ''
    });

    const [aiResult, setAiResult] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAiChange = (e, name) => {
        setAiFormData(prev => ({ ...prev, [name]: e.target.value }));
    };

    const handleGenerateDiagnosis = async () => {
        if (!aiFormData.age || !aiFormData.sex || !aiFormData.symptoms) {
            setAiResult("Please fill all fields.");
            return;
        }

        setLoading(true);

        try {
            const payload = {
                age: parseInt(aiFormData.age, 10),
                gender: aiFormData.sex.toLowerCase(),
                symptoms: aiFormData.symptoms
                    .split(',')
                    .map(s => s.trim())
                    .filter(Boolean)
            };

            const result = await aiApi.generateDiagnosis(payload);

            if (result?.possible_diseases) {
                const formatted = result.possible_diseases
                    .map(d => `${d.icd_code} ${d.name}`)
                    .join('\n');

                setAiResult(formatted);
            } else {
                setAiResult(result.diagnosis || "No result");
            }
        } catch (err) {
            console.error(err);
            setAiResult("Error generating diagnosis.");
        } finally {
            setLoading(false);
        }
    };

    return (
    <div className={styles.wrapper}>
        <div className={styles.card}>
            <h2 className={styles.title}>🧠 AI Diagnosis Assistant</h2>

            <p className={styles.subtitle}>
                Enter patient details to get AI-powered suggestions
            </p>

            <AnimatedInput
                label="Symptoms"
                value={aiFormData.symptoms}
                onChange={(e) => handleAiChange(e, 'symptoms')}
                placeholder="e.g. fever, cough, headache"
                className={styles.fullWidth}
            />

            <div className={styles.row}>
    <div className={styles.inputGroup}>
        <AnimatedInput
            label="Sex"
            type="select"
            value={aiFormData.sex}
            onChange={(e) => handleAiChange(e, 'sex')}
            options={[
                { value: "", label: "Select", disabled: true },
                { value: "MALE", label: "Male" },
                { value: "FEMALE", label: "Female" }
            ]}
        />
    </div>

    <div className={styles.inputGroup}>
        <AnimatedInput
            label="Age"
            type="number"
            value={aiFormData.age}
            onChange={(e) => handleAiChange(e, 'age')}
            placeholder="Age"
        />
    </div>
</div>

            <button
                className={styles.button}
                onClick={handleGenerateDiagnosis}
                disabled={loading}
            >
                {loading ? "⏳ Analyzing..." : "⚡ Generate Diagnosis"}
            </button>

            <div className={styles.resultBox}>
                <label>AI Result</label>
                <textarea
                    value={aiResult}
                    placeholder="AI suggestions will appear here..."
                    readOnly
                />
            </div>
        </div>
    </div>
);
    // return (
    //     <div className={styles.aiContainer}>
    //         <h2 className={styles.aiTitle}>AI Assistant</h2>

    //         <AnimatedInput
    //             label="Symptoms"
    //             value={aiFormData.symptoms}
    //             onChange={(e) => handleAiChange(e, 'symptoms')}
    //             placeholder="Describe symptoms..."
    //         />

    //         <div className={styles.row}>
    //             <AnimatedInput
    //                 label="Sex"
    //                 type="select"
    //                 value={aiFormData.sex}
    //                 onChange={(e) => handleAiChange(e, 'sex')}
    //                 options={[
    //                     { value: "", label: "Sex", disabled: true },
    //                     { value: "MALE", label: "Male" },
    //                     { value: "FEMALE", label: "Female" }
    //                 ]}
    //             />

    //             <AnimatedInput
    //                 label="Age"
    //                 type="number"
    //                 value={aiFormData.age}
    //                 onChange={(e) => handleAiChange(e, 'age')}
    //                 placeholder="Age"
    //             />
    //         </div>

    //         <button onClick={handleGenerateDiagnosis} disabled={loading}>
    //             {loading ? "Analyzing..." : "Generate Diagnosis"}
    //         </button>

    //         <textarea
    //             value={aiResult}
    //             placeholder="AI result..."
    //             readOnly
    //         />
    //     </div>
    // );
};

export default AIAssistant;
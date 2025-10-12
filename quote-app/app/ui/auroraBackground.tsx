"use client";
import {useEffect} from "react";
import styles from "./auroraBackground.module.css";

export default function AuroraBackground({c1, c2, c3, c4} : {c1: string, c2: string, c3: string, c4: string}) {
    useEffect(() => {
        const root = document.documentElement;
        root.style.setProperty("--c1", c1);
        root.style.setProperty("--c2", c2);
        root.style.setProperty("--c3", c3);
        root.style.setProperty("--c4", c4);
    }, [c1, c2, c3, c4]);

    return (
        <div className={`${styles.aurora} fixed`}></div>
    );
}
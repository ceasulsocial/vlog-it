import { useState } from "react";
import filter_icon from "../assets/filter_icon.png";
import xbutton from "../assets/xbutton.png";
import "./FilterButton.css";

export default function FilterButton({ onApply, currentFilter }) {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState(currentFilter || "");

    const handleSubmit = (e) => {
        e.preventDefault();
        onApply(input);
        setIsOpen(false);
    };

    const handleClear = () => {
        setInput("");
        onApply("");
        setIsOpen(false);
    };

    return (
        <>
            <button 
                className="box-profile-button filter-button-trigger" 
                onClick={() => setIsOpen(true)}
            >
                <img src={filter_icon} alt="Filter" className="btn-icon" />
                Filters
            </button>

            {isOpen && (
                <div className="edit-vlog-overlay" onClick={() => setIsOpen(false)}>
                    <div className="edit-vlog-modal filter-button-modal" onClick={(e) => e.stopPropagation()}>
                        
                        <button className="edit-vlog-close" onClick={() => setIsOpen(false)}>
                            <img src={xbutton} alt="Close" />
                        </button>

                        <h2 className="filter-button-title">Filter</h2>
                        <p className="filter-button-desc">
                            Type tags separated by spaces (e.g., "workshop IT gaming")
                        </p>

                        <form onSubmit={handleSubmit} className="filter-button-form">
                            <input 
                                type="text" 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="e.g., workshop IT"
                                className="filter-button-input"
                            />
                            <div className="filter-button-actions">
                                <button type="button" onClick={handleClear} className="filter-button-clear">
                                    Clear
                                </button>
                                <button type="submit" className="box-profile-button filter-button-apply">
                                    Apply Filter
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
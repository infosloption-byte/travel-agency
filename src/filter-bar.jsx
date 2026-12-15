/** @jsx atlasElement */
import React from "react";
import {Search} from "lucide-react";
import {atlasElement,localize} from "./i18n.js";
import {displayCurrency,displayInput,baseInput} from "./currency.js";
export function FilterBar({children,className=""}){return <div className={"atlas-filterbar "+className}>{children}</div>}
export function FilterSearch({value,onChange,placeholder="Search",autoFocus=false}){return <label className="atlas-filter-search"><Search size={17}/><input aria-label={placeholder} autoFocus={autoFocus} value={value} placeholder={placeholder} onChange={e=>onChange(e.target.value)}/></label>}
export function FilterPrice({min,max,setMin,setMax}){return <div className="atlas-price-filter"><span>{localize("Price")} ({displayCurrency()})</span><div><input type="number" min="0" aria-label="Minimum price" placeholder="Min" step="any" value={displayInput(min)} onChange={e=>setMin(baseInput(e.target.value))}/><span>–</span><input type="number" min="0" aria-label="Maximum price" placeholder="Max" step="any" value={displayInput(max)} onChange={e=>setMax(baseInput(e.target.value))}/></div></div>}
export function FilterToggle({value,onChange,children}){return <label className="atlas-filter-toggle"><input type="checkbox" checked={value} onChange={e=>onChange(e.target.checked)}/><span>{children}</span></label>}

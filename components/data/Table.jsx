import React from "react";
import { Checkbox } from "../forms/Checkbox";
const cx=(...a)=>a.filter(Boolean).join(" ");

const SORT_ICONS={
  none:"M18.611 9.81818V4.90909M13.1565 14.1818V4.90909M7.63645 4.90909V19.0909M4.90918 17.4545L7.63645 20.1818L10.4292 17.4545",
  ascending:"M11.9999 17.4545V7.63635M7.63623 11.6084L11.9999 7.63635L16.3635 11.6084",
  descending:"M11.9999 6.54544V16.3636M7.63623 12.3927L11.9999 16.3636L16.3635 12.3927",
};

/** Header cell. With onSort it renders a button that cycles the sort icon. */
export function TableHeaderCell({children,sort,onSort,align="start",className,...props}){
  const sortable=!!onSort||sort!==undefined;
  const s=sort||"none";
  const ariaSort=sortable?(s==="none"?"none":s):undefined;
  const icon=sortable&&<svg className={cx("table__sort",s==="none"&&"table__sort--none")} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={SORT_ICONS[s]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  return (<th scope="col" aria-sort={ariaSort} className={cx("table__th",align==="end"&&"table__th--end",className)} {...props}>
    {onSort
      ?<button type="button" className="table__header-cell" onClick={onSort}>{children}{icon}</button>
      :<span className="table__header-cell table__header-cell--static">{children}{icon}</span>}
  </th>);
}

/** Body cell. type="numeric" right-aligns; pass any node (e.g. a Tag) as children for a slot cell. */
export function TableCell({type="text",className,children,...props}){
  return <td className={cx("table__cell",type==="numeric"&&"table__cell--numeric",className)} {...props}>{children}</td>;
}

/** Body row. Selection state drives the leading checkbox when selectable. */
export function TableRow({selected=false,disabled=false,selectable=false,onSelectChange,selectLabel="Select row",className,children,...props}){
  return (<tr aria-selected={selectable?selected:undefined} aria-disabled={disabled||undefined}
    className={cx("table__row",selected&&"table__row--selected",disabled&&"table__row--disabled",className)} {...props}>
    {selectable&&<td className="table__select"><Checkbox checked={selected} disabled={disabled} aria-label={selectLabel} onChange={e=>onSelectChange&&onSelectChange(e.target.checked)}/></td>}
    {children}
  </tr>);
}

/**
 * Data table: muted header row with sortable header cells, 40px body rows,
 * optional checkbox selection column.
 */
export function Table({columns=[{key:"name",label:"Name"},{key:"status",label:"Status"},{key:"updated",label:"Updated"},{key:"events",label:"Events",type:"numeric"}],
  rows=[],rowKey="id",selectable=false,selected,onSelectionChange,sort,onSortChange,caption,className,...props}){
  const [innerSel,setInnerSel]=React.useState([]);
  const sel=selected!==undefined?selected:innerSel;
  const setSel=next=>{if(selected===undefined)setInnerSel(next);onSelectionChange&&onSelectionChange(next)};
  const keyOf=(r,i)=>r[rowKey]!==undefined?r[rowKey]:i;
  const enabled=rows.filter(r=>!r.disabled).map(keyOf);
  const allOn=enabled.length>0&&enabled.every(k=>sel.includes(k));
  const nextSort=key=>{
    const cur=sort&&sort.key===key?sort.direction:"none";
    const dir=cur==="none"?"ascending":cur==="ascending"?"descending":"none";
    onSortChange&&onSortChange(dir==="none"?null:{key,direction:dir});
  };
  return (<table className={cx("table",className)} {...props}>
    {caption&&<caption className="table__caption">{caption}</caption>}
    <thead>
      <tr className="table__header-row">
        {selectable&&<th scope="col" className="table__select"><Checkbox checked={allOn} disabled={!enabled.length} aria-label="Select all rows" onChange={e=>setSel(e.target.checked?enabled:[])}/></th>}
        {columns.map(c=>{
          const align=c.type==="numeric"?"end":"start";
          const sortable=c.sortable!==false&&!!onSortChange;
          const s=sort&&sort.key===c.key?sort.direction:(sortable?"none":undefined);
          return <TableHeaderCell key={c.key} align={align} sort={s} onSort={sortable?()=>nextSort(c.key):undefined}>{c.label}</TableHeaderCell>;
        })}
      </tr>
    </thead>
    <tbody>
      {rows.map((r,i)=>{
        const k=keyOf(r,i);
        return (<TableRow key={k} selectable={selectable} selected={sel.includes(k)} disabled={!!r.disabled}
          onSelectChange={on=>setSel(on?[...sel,k]:sel.filter(x=>x!==k))}>
          {columns.map(c=><TableCell key={c.key} type={c.type}>{c.render?c.render(r):r[c.key]}</TableCell>)}
        </TableRow>);
      })}
    </tbody>
  </table>);
}

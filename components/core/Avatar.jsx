import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");

/** 32px round headshot with a 1px white ring, or a "+N" overflow chip when `count` is set. */
export function Avatar({src="assets/avatars/headshot-1.jpg",alt="",count,className,...props}){
  if(count!==undefined&&count!==null){
    const n=typeof count==="number"?"+"+count:count;
    return (<span className={cx("avatar","avatar--overflow",className)} role="img" aria-label={typeof count==="number"?count+" more":String(count)} {...props}>
      <span className="avatar__count" aria-hidden="true">{n}</span>
    </span>);
  }
  return (<span className={cx("avatar",className)} {...props}>
    <img className="avatar__img" src={src} alt={alt}/>
  </span>);
}

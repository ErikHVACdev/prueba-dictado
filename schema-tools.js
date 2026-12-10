// Compiler for the JSON Schema subset used by the copied fixture.
// Objects have all properties in schema order; no extra fields are generated.
export function schemaToGBNF(schema) {
  const rules = [
    'ws ::= [ \\t\\n\\r]*',
    'string ::= "\\\"" ([^"\\\\\\x00-\\x1F] | "\\\\" (["\\\\/bfnrt] | "u" [0-9a-fA-F]{4}))* "\\\"" ws',
    'integer ::= "-"? ("0" | [1-9] [0-9]*) ws',
    'number ::= "-"? ("0" | [1-9] [0-9]*) ("." [0-9]+)? ([eE] [+-]? [0-9]+)? ws',
    'boolean ::= ("true" | "false") ws',
    'null ::= "null" ws',
  ];
  let id=0;
  const literal=value=>JSON.stringify(JSON.stringify(value));
  function compile(s) {
    if (s.enum) { const name=`r${id++}`; rules.push(`${name} ::= (${s.enum.map(literal).join(' | ')}) ws`); return name; }
    if (Array.isArray(s.type)) { const name=`r${id++}`; rules.push(`${name} ::= ${s.type.map(type=>compile({...s,type})).join(' | ')}`); return name; }
    if (['string','number','integer','boolean','null'].includes(s.type)) return s.type;
    const name=`r${id++}`;
    if(s.type==='object') {
      const fields=Object.entries(s.properties).map(([key,value])=>`${literal(key)} ws ":" ws ${compile(value)}`);
      rules.push(`${name} ::= "{" ws ${fields.join(' "," ws ')} "}" ws`);
    } else if(s.type==='array') { const item=compile(s.items); rules.push(`${name} ::= "[" ws (${item} ("," ws ${item})*)? "]" ws`); }
    else throw Error(`Tipo de schema no admitido: ${s.type}`);
    return name;
  }
  const top=compile(schema);
  return `root ::= ws ${top}\n${rules.join('\n')}\n`;
}
export function validate(value, schema, path='$') {
  const errors=[];
  function check(v,s,p) {
    if(s.enum) { if(!s.enum.some(x=>x===v)) errors.push(`${p}: fuera del enum`); return; }
    const types=Array.isArray(s.type)?s.type:[s.type];
    const matches=t=>t==='null'?v===null:t==='array'?Array.isArray(v):t==='object'?v!==null&&typeof v==='object'&&!Array.isArray(v):t==='integer'?Number.isInteger(v):t==='number'?typeof v==='number'&&Number.isFinite(v):typeof v===t;
    if(!types.some(matches)) { errors.push(`${p}: se esperaba ${types.join(' o ')}`); return; }
    if(v===null) return;
    if(types.includes('object')) {
      for(const key of s.required || []) if(!Object.hasOwn(v,key)) errors.push(`${p}.${key}: obligatorio`);
      for(const [key,val] of Object.entries(v)) {
        if(s.properties[key]) check(val,s.properties[key],`${p}.${key}`);
        else errors.push(`${p}.${key}: campo adicional`);
      }
    }
    if(types.includes('array')) v.forEach((item,i)=>check(item,s.items,`${p}[${i}]`));
  }
  check(value,schema,path); return errors;
}

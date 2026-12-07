/* OMML is the source. The page projects that XML to MathML Core. */
(() => {
  const NS='http://schemas.openxmlformats.org/officeDocument/2006/math';
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  const sub=Object.fromEntries(Array.from('₀₁₂₃₄₅₆₇₈₉ₐₑᵢₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦ', (c,i)=>[c,'0123456789aeiklmnoprstuvxb'[i]]));
  const sup=Object.fromEntries(Array.from('⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼ⁿᵅᵝᵈˢ', (c,i)=>[c,'0123456789+=-nαβds'[i]]));
  sup['⁻']='−'; sup['⁼']='='; sup['ᵇ']='b';
  const aliases={
    Qd:'Q_d',Qs:'Q_s',Qp:'Q_p',Qm:'Q_m',Qc:'Q_c',
    Pb:'P_b',Ps:'P_s',Pd:'P_d',Pm:'P_m',Pc:'P_c',Psupply:'P_{pen}',
    Yd:'Y_d',Ed:'E_d',MPK:'MP_K',MPL:'MP_L',QK:'Q_K',QL:'Q_L',QKK:'Q_{KK}',QLL:'Q_{LL}',QKL:'Q_{KL}',QLK:'Q_{LK}'
  };
  const fixed=new Set(Object.keys(aliases).concat('AE AP AC AR APC APS ATC AVC AFC CF FC VC TC TU TR TP MR MC MU MP MPC MPS CS PS TS NX DWL MRS MRTS Rp ln lim max min'.split(' ')));
  const simple='aAbBcCdDeEfFgGhHiIjJkKlLmMnNoOpPqQrRsStTuUvVwWxXyYzZαβγδΔεθλπστυτφ∂';
  const allowedLower=new Set(['dx','dy','dq','dt','uv','br','hr','kx','bx','nx','ln','lim','max','min']);
  const operators=/^[=<>≤≥≠≈≡+−\-×·⋅*/^_();,:[\]{}|→∈∉∪∩∅∫∑√∘′″‴%±½⋯¯]$/u;
  const mathematical=/[=<>≤≥≠≈+−×·⋅*/^_→∈∉∪∩∫∑√∘′″‴%±½]/u;
  const expressionPattern=/[A-Za-z]+|\d+(?:\.\d{3})*(?:,\d+)?(?:\.\d+)?|[\u0304]|[^\s]/gu;
  const generated=new Map();

  function wordParts(word) {
    if(fixed.has(word)||word.length===1&&simple.includes(word)) return [word];
    if(/^(?:[A-Z][a-z]|IS|LM|RPS|UTS|UAS|FEB|CPL|CPMK|UMKM)$/u.test(word)||/[a-z]{3,}/u.test(word)) return null;
    if(!/[A-Z]/.test(word)&&!allowedLower.has(word)) return null;
    const parts=[];
    for(let offset=0;offset<word.length;){
      let found='';
      for(let length=Math.min(7,word.length-offset);length>1;length--){
        const candidate=word.slice(offset,offset+length);
        if(fixed.has(candidate)){found=candidate;break;}
      }
      if(!found) found=word[offset];
      if(!fixed.has(found)&&!simple.includes(found)) return null;
      parts.push(found);
      offset+=found.length;
    }
    if(/[a-z]{2,}/.test(word)&&!allowedLower.has(word)&&!parts.some(part=>part.length>1)) return null;
    return parts;
  }

  function scan(source) {
    const result=[];
    for(const match of source.matchAll(expressionPattern)){
      const text=match[0];
      const start=match.index;
      if(/^[A-Za-z]+$/.test(text)){
        const parts=wordParts(text);
        if(!parts){result.push({text,start,end:start+text.length,type:'prose'});continue;}
        let position=start;
        for(const part of parts){
          result.push({text:part,start:position,end:position+part.length,type:part==='Rp'?'unit':'word'});
          position+=part.length;
        }
      }else{
        const type=/^\d/.test(text)?'number':sup[text]?'sup':sub[text]?'sub':
          text==='\u0304'?'bar':simple.includes(text)?'word':operators.test(text)?'op':'prose';
        result.push({text,start,end:start+text.length,type});
      }
    }
    return result;
  }

  function useful(tokens) {
    const words=tokens.filter(t=>t.type==='word');
    if(words.length){
      if(words.every(t=>['min','max','Rp','ln','lim'].includes(t.text))&&tokens.length===words.length) return false;
      return true;
    }
    const values=tokens.filter(t=>t.type==='number');
    const expression=tokens.map(t=>t.text).join('');
    return tokens.some(t=>['sub','sup','bar'].includes(t.type)||/[∫√∪∩∅≤≥≠≈]/u.test(t.text))
      ||values.length>0&&mathematical.test(expression)&&!/^−?\d+(?:[,.]\d+)?$/u.test(expression)
      ||/^−\d/u.test(expression)
      ||values.length>1&&/^[({[]/.test(expression);
  }

  function segments(source) {
    const tokens=scan(source);
    const pieces=[];
    let run=[];
    let end=0;
    function push(){
      if(!run.length) return;
      while(run.length&&/^[,;:.)\]}]$/u.test(run[0].text)) run.shift();
      while(run.length&&/^[,;:.]$/u.test(run.at(-1).text)) run.pop();
      // Parentheses enclosing prose belong to the sentence, not to the equation.
      for(const [open,close] of [['(',')'],['[',']'],['{','}']]){
        const balance=run.reduce((sum,t)=>sum+(t.text===open?1:t.text===close?-1:0),0);
        if(balance>0&&run.at(-1)?.text===open) run.pop();
        if(balance>0&&run[0]?.text===open) run.shift();
        if(balance<0&&run.at(-1)?.text===close) run.pop();
      }
      if(run.length&&useful(run)){
        const from=run[0].start, to=run.at(-1).end;
        if(from>end) pieces.push({text:source.slice(end,from),math:false});
        pieces.push({text:source.slice(from,to),math:true});
        end=to;
      }
      run=[];
    }
    for(const token of tokens){
      if(token.type==='prose'){
        push();
        continue;
      }
      if(run.length&&source.slice(run.at(-1).end,token.start).includes('\n')) push();
      run.push(token);
    }
    push();
    if(end<source.length) pieces.push({text:source.slice(end),math:false});
    return pieces;
  }

  const mathRun=(value,normal=false)=>'<m:r>'+(normal?'<m:rPr><m:nor/></m:rPr>':'')+'<m:t xml:space="preserve">'+escape(value)+'</m:t></m:r>';
  const argument=(name,content)=>'<m:'+name+'>'+content+'</m:'+name+'>';
  const part=(name,items)=>'<m:'+name+'>'+items.map(([key,value])=>argument(key,value)).join('')+'</m:'+name+'>';
  function script(base,lower,upper){
    if(lower&&upper) return part('sSubSup',[['e',base],['sub',lower],['sup',upper]]);
    if(lower) return part('sSub',[['e',base],['sub',lower]]);
    if(upper) return part('sSup',[['e',base],['sup',upper]]);
    return base;
  }
  function normalize(source){
    return source
      .replace(/lim\s*\(([^()]*→[^()]*)\)/gu,'lim_{$1}')
      .replace(/∫\(atas ([^,]+), bawah ([^)]+)\)/gu,'∫_{$2}^{$1}')
      .replace(/\b(Q|E) (impas|busur)\b/gu,'$1_{$2}')
      .replace(/\b(penerimaan|pengeluaran)(?=\s*=)/gu,word=>'{'+word+'}')
      .replace(/\bDWL pajak linear(?=\s*=)/gu,'DWL')
      .replace(/\bPd\b/gu,'Pᵈ')
      .replace(/\bPsupply\b/gu,'Pˢ')
      .replace(/\bPs(?=\([Qq]\))/gu,'Pˢ')
      .replace(/\b([YQPr])\*(?![A-Za-z0-9])/gu,'$1^*')
      .replace(/Pᵦ/gu,'P_b').replace(/Pₛ/gu,'P_s')
      .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹])·(?=[⁰¹²³⁴⁵⁶⁷⁸⁹])/gu,'$1⁖');
  }

  function convert(source) {
    const tokens=scan(normalize(source));
    let index=0;
    let ceiling=tokens.length;
    const at=()=>index<ceiling?tokens[index]:undefined;
    const value=()=>at()?.text;
    const next=()=>tokens[index++];
    const boundaries=new Set(['=', '≠', '<', '>', '≤', '≥', '≈', '→', '∈', '∉', '∪', '∩', '+', '−', '-', ',', ';', ':', '×', '·', '⋅', '*', '±']);
    const ends=new Set([')',']','}']);
    const delims={'(':')','[':']','{':'}','|':'|'};
    const allowedFunctions=new Set(['ln','lim','max','min']);
    function group(left,right,hide=false){
      const body=expression(right);
      const closed=value()===right;
      if(closed) next();
      if(hide) return body;
      if(!closed) return mathRun(left)+body;
      return '<m:d><m:dPr><m:begChr m:val="'+escape(left)+'"/><m:endChr m:val="'+escape(right)+'"/></m:dPr>'+argument('e',body)+'</m:d>';
    }
    function parameter(){
      const delimiter=value();
      if(delimiter==='{'||delimiter==='('||delimiter==='['){next();return group(delimiter,delims[delimiter],true);}
      if(!at()) return '';
      const token=next();
      return mathRun(sub[token.text]??sup[token.text]??token.text,token.type==='prose');
    }
    function atom() {
      const token=next();
      if(!token) return '';
      const text=token.text;
      if(text==='∫'||text==='∑'){
        const {lower,upper}=scripts();
        const previous=ceiling;
        let depth=0;
        for(let i=index;i<ceiling;i++){
          const pivot=tokens[i].text;
          if(depth===0&&(/[=≠≈≤≥<>;,]/u.test(pivot)||ends.has(pivot))) {ceiling=i;break;}
          if(pivot==='('||pivot==='['||pivot==='{') depth++;
          if(ends.has(pivot)) depth--;
        }
        const operand=expression();
        ceiling=previous;
        return '<m:nary><m:naryPr><m:chr m:val="'+text+'"/><m:limLoc m:val="subSup"/><m:subHide m:val="'+(lower?'0':'1')+'"/><m:supHide m:val="'+(upper?'0':'1')+'"/></m:naryPr>'+argument('sub',lower)+argument('sup',upper)+argument('e',operand)+'</m:nary>';
      }
      if(text==='½') return part('f',[['num',mathRun('1')],['den',mathRun('2')]]);
      if(text==='√'){
        if(value()==='('){next();const radicand=group('(',')',true);return radical(radicand);}
        return at()?radical(atom()):mathRun(text);
      }
      if(delims[text]) return group(text,delims[text],false);
      if(aliases[text]){
        const [name,underscript]=aliases[text].split('_');
        return script(mathRun(name),mathRun(underscript.replace(/[{}]/g,'')),'');
      }
      if(text==='lim'){
        const {lower,upper}=scripts();
        if(lower) return part('limLow',[['e',mathRun(text,true)],['lim',lower]]);
        return script(mathRun(text,true),'',upper);
      }
      return mathRun(text,token.type==='prose'||token.type==='unit'||allowedFunctions.has(text));
    }
    function radical(inner){
      return '<m:rad><m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/>'+argument('e',inner)+'</m:rad>';
    }
    function scripts(){
      let lower='',upper='',bar=false;
      while(at()){
        const token=at();
        if(token.text==='^'||token.text==='_'){
          next();
          if(token.text==='^') upper+=parameter();
          else lower+=parameter();
        }else if(token.type==='sup'||token.type==='sub'||token.text==='⁖'){
          next();
          if(token.type==='sub') lower+=mathRun(sub[token.text]);
          else upper+=mathRun(token.text==='⁖'?',':sup[token.text]);
        }else if(/^[′″‴]$/u.test(token.text)){
          upper+=mathRun(next().text);
        }else if(token.type==='bar'){next();bar=true;}
        else break;
      }
      return {lower,upper,bar};
    }
    function expression(stop){
      let result='',product='',numerator=null;
      const flush=()=>{
        if(numerator!==null) result+=part('f',[['num',numerator],['den',product||mathRun('')]]);else result+=product;
        product='';numerator=null;
      };
      while(at()&&value()!==stop){
        const text=value();
        if(text==='/'){
          next();
          if(!product&&numerator===null){result+=mathRun(text);continue;}
          if(numerator!==null) product=part('f',[['num',numerator],['den',product]]);
          numerator=product;
          product='';
        }else if(text==='∫'||text==='∑'||text==='lim'){
          flush();
          result+=atom();
        }else if(boundaries.has(text)||ends.has(text)){
          flush();
          result+=mathRun(next().text);
        }else{
          let base=atom();
          const {lower,upper,bar}=scripts();
          if(bar) base='<m:bar><m:barPr><m:pos m:val="top"/></m:barPr>'+argument('e',base)+'</m:bar>';
          product+=script(base,lower,upper);
        }
      }
      flush();
      return result;
    }
    return '<m:oMath xmlns:m="'+NS+'">'+expression()+'</m:oMath>';
  }

  function project(xml) {
    const document=new DOMParser().parseFromString(xml,'application/xml');
    const root=document.documentElement;
    const children=(el,key)=>Array.from(el?.children||[]).find(child=>child.localName===key);
    const content=(el,key)=>Array.from(children(el,key)?.children||[]).map(render).join('');
    const row=(el,key)=>'<mrow>'+content(el,key)+'</mrow>';
    const flag=(element,key)=>children(element,key)?.getAttributeNS(NS,'val')==='1';
    const value=(element,key)=>children(element,key)?.getAttributeNS(NS,'val')??'';
    function render(el){
      switch(el.localName){
        case 'r':{
          const text=children(el,'t')?.textContent??'';
          const role=/^\d+(?:[.,]\d+)*$/u.test(text)?'mn':operators.test(text)||text==='−'?'mo':children(children(el,'rPr'),'nor')&&!/^(ln|lim|max|min)$/u.test(text)?'mtext':'mi';
          return '<'+role+'>'+escape(text)+'</'+role+'>';
        }
        case 'f': return '<mfrac>'+row(el,'num')+row(el,'den')+'</mfrac>';
        case 'rad': return '<msqrt>'+content(el,'e')+'</msqrt>';
        case 'sSub': return '<msub>'+row(el,'e')+row(el,'sub')+'</msub>';
        case 'sSup': return '<msup>'+row(el,'e')+row(el,'sup')+'</msup>';
        case 'sSubSup': return '<msubsup>'+row(el,'e')+row(el,'sub')+row(el,'sup')+'</msubsup>';
        case 'limLow': return '<munder>'+row(el,'e')+row(el,'lim')+'</munder>';
        case 'bar': return '<mover accent="true">'+row(el,'e')+'<mo>¯</mo></mover>';
        case 'd': {
          const rules=children(el,'dPr');
          return '<mrow><mo stretchy="true">'+escape(value(rules,'begChr'))+'</mo>'+content(el,'e')+'<mo stretchy="true">'+escape(value(rules,'endChr'))+'</mo></mrow>';
        }
        case 'nary':{
          const rules=children(el,'naryPr');
          const lower=!flag(rules,'subHide'), upper=!flag(rules,'supHide');
          const base='<mo>'+escape(value(rules,'chr'))+'</mo>';
          const op=lower&&upper?'msubsup':lower?'msub':upper?'msup':null;
          return (op?'<'+op+'>'+base+(lower?row(el,'sub'):'')+(upper?row(el,'sup'):'')+'</'+op+'>':base)+content(el,'e');
        }
        default: return '';
      }
    }
    return Array.from(root.children).map(render).join('');
  }

  function format(source,display=false){
    let item=generated.get(source);
    if(!item){
      const xml=convert(source);
      item={xml, presentation:project(xml)};
      if(generated.size>=1200) generated.delete(generated.keys().next().value);
      generated.set(source,item);
    }
    return '<math class="'+(display?'math-display':'math-inline')+'"'+(display?' display="block"':'')+'><semantics><mrow>'+item.presentation+'</mrow><annotation encoding="application/omml+xml">'+escape(item.xml)+'</annotation></semantics></math>';
  }

  function inline(source){
    return segments(String(source)).map(piece=>piece.math?'<span class="math-run">'+format(piece.text)+'</span>':escape(piece.text)).join('');
  }

  function expressions(source) {
    return segments(String(source)).filter(piece=>piece.math).map(piece=>piece.text);
  }

  function identifiers(source) {
    const tokens=scan(source);
    const names=[];
    for(let index=0;index<tokens.length;index++){
      const token=tokens[index];
      if(token.type==='word'){
        let name=token.text;
        const following=tokens[index+1];
        if(name==='Pd') name='Pᵈ';
        if(name==='Psupply'||name==='Ps'&&/^\([Qq]\)/u.test(source.slice(token.end))) name='Pˢ';
        if(following&&following.start===token.end){
          if((token.text==='Δ'||token.text==='d')&&following.type==='word'){
            name+=following.text;
            index++;
          }else if(following.type==='sub'||/[′″‴*]/u.test(following.text)||following.type==='bar'||following.type==='sup'&&/^[ᵈˢ]$/u.test(following.text)){
            name+=following.text;
            index++;
          }else if(following.type==='number'&&/^[A-Z]$/u.test(token.text)){
            name+=following.text;
            index++;
          }
        }
        if((token.text==='Q'||token.text==='E')&&/^\s+(impas|busur)\b/u.test(source.slice(token.end))){
          name+=' '+source.slice(token.end).trimStart().split(/\s|=/u)[0];
        }
        names.push(name);
      }else if(/[∫∑√∪∩∂→]/u.test(token.text)) names.push(token.text);
    }
    return names.filter(name=>!['ln','min','max','Rp','KK','KL','LL','LK'].includes(name));
  }

  window.MathNotation={convert, format, inline, expressions, identifiers, segments};
})();

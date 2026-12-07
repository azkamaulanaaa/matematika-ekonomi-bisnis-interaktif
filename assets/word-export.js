/* A minimal, store-only ZIP keeps the Word download available offline. */
(() => {
  const encoder=new TextEncoder();
  const table=Uint32Array.from({length:256},(_,i)=>{
    let n=i;
    for(let bit=0;bit<8;bit++) n=(n&1)?0xedb88320^(n>>>1):n>>>1;
    return n;
  });
  const crc32=bytes=>{
    let crc=0xffffffff;
    for(const byte of bytes) crc=table[(crc^byte)&255]^(crc>>>8);
    return (crc^0xffffffff)>>>0;
  };

  function packageFiles(files){
    const locals=[],directory=[];
    let position=0, size=0;
    for(const [name,content] of Object.entries(files)){
      const filename=encoder.encode(name), body=encoder.encode(content), crc=crc32(body);
      const local=new Uint8Array(30+filename.length), publicEntry=new Uint8Array(46+filename.length);
      const l=new DataView(local.buffer), p=new DataView(publicEntry.buffer);
      l.setUint32(0,0x04034b50,true);
      l.setUint16(4,20,true);
      l.setUint16(12,33,true);
      l.setUint32(14,crc,true);
      l.setUint32(18,body.length,true);
      l.setUint32(22,body.length,true);
      l.setUint16(26,filename.length,true);
      local.set(filename,30);
      p.setUint32(0,0x02014b50,true);
      p.setUint16(4,20,true);
      p.setUint16(6,20,true);
      p.setUint16(14,33,true);
      p.setUint32(16,crc,true);
      p.setUint32(20,body.length,true);
      p.setUint32(24,body.length,true);
      p.setUint16(28,filename.length,true);
      p.setUint32(42,position,true);
      publicEntry.set(filename,46);
      locals.push(local,body);
      directory.push(publicEntry);
      position+=local.length+body.length;
      size+=publicEntry.length;
    }
    const footer=new Uint8Array(22), f=new DataView(footer.buffer);
    f.setUint32(0,0x06054b50,true);
    f.setUint16(8,directory.length,true);
    f.setUint16(10,directory.length,true);
    f.setUint32(12,size,true);
    f.setUint32(16,position,true);
    return new Blob([...locals,...directory,footer],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  }

  const escape=value=>String(value).replace(/[&<>]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[char]));
  const wordRun=value=>'<w:r><w:t xml:space="preserve">'+escape(value)+'</w:t></w:r>';
  const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const M='http://schemas.openxmlformats.org/officeDocument/2006/math';
  const relation='http://schemas.openxmlformats.org/package/2006/relationships';
  const officialRel='http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
  const header='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const equation=source=>window.MathNotation.convert(source);
  const paragraph=(contents,style='')=>'<w:p>'+(style?'<w:pPr><w:pStyle w:val="'+style+'"/></w:pPr>':'')+contents+'</w:p>';
  const inline=text=>window.MathNotation.segments(String(text)).map(piece=>piece.math?equation(piece.text):wordRun(piece.text)).join('');
  const prose=text=>paragraph(inline(text));
  const heading=(text,style)=>paragraph(wordRun(text),style);
  const display=source=>paragraph('<m:oMathPara>'+equation(source)+'</m:oMathPara>');

  function legends(expressions,context){
    const list=window.NOTATION_LEGEND.legend(expressions,context);
    return list.length?heading('Keterangan notasi','Heading3')+list.map(([symbol,label])=>paragraph(equation(symbol)+inline(' — '+label))).join(''):'';
  }

  function create(chapters,exercises,models,expressionsFor){
    const body=[heading('Matematika Ekonomi dan Bisnis','Title'),prose('FEB60004. Materi, rumus, notasi, dan pembahasan soal.')];
    for(const chapter of chapters){
      body.push(heading(chapter.title,'Heading1'),prose(chapter.goal));
      for(const [index,[title,text]] of chapter.concepts.entries()){
        const displayFormulas=expressionsFor(chapter,index);
        body.push(heading(title,'Heading2'),prose(text),...displayFormulas.map(display),
          legends([...displayFormulas,...window.MathNotation.expressions(text)],chapter.id+':'+index));
      }
      body.push(prose(chapter.note));
      const level=['Mudah','Sedang','Sulit','Sangat sulit'];
      for(const [index,exercise] of exercises[chapter.id].entries()){
        body.push(heading(level[index]+' · '+exercise.title,'Heading2'),prose(exercise.prompt),
          ...exercise.steps.map((step,i)=>prose((i+1)+'. '+step)),prose(exercise.result),
          legends([exercise.prompt,...exercise.steps,exercise.result].flatMap(window.MathNotation.expressions),chapter.id+':soal-'+index));
      }
    }
    if(Object.keys(models).length) body.push(heading('Kalkulator dengan nilai awal','Heading1'));
    for(const [id,model] of Object.entries(models)){
      const values=Object.fromEntries(model.fields.map(field=>[field.id,field.value]));
      const steps=model.solve(values).steps;
      body.push(heading(model.title,'Heading2'),prose(model.about),
        ...steps.map(prose),legends(steps.flatMap(window.MathNotation.expressions),'model-'+id));
    }
    const buildStyles=([name,size])=>`<w:style w:type="paragraph" w:styleId="${name}"><w:name w:val="${name}"/><w:rPr><w:b/><w:sz w:val="${size}"/><w:color w:val="372280"/></w:rPr></w:style>`;
    const styles=header+`<w:styles xmlns:w="${W}"><w:docDefaults><w:rPrDefault><w:rPr><w:lang w:val="id-ID"/></w:rPr></w:rPrDefault></w:docDefaults>${[['Title',36],['Heading1',28],['Heading2',24],['Heading3',22]].map(buildStyles).join('')}</w:styles>`;
    return packageFiles({
      '[Content_Types].xml':header+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',
      '_rels/.rels':header+`<Relationships xmlns="${relation}"><Relationship Id="rId1" Type="${officialRel}officeDocument" Target="word/document.xml"/></Relationships>`,
      'word/_rels/document.xml.rels':header+`<Relationships xmlns="${relation}"><Relationship Id="rId1" Type="${officialRel}styles" Target="styles.xml"/></Relationships>`,
      'word/document.xml':header+`<w:document xmlns:w="${W}" xmlns:m="${M}"><w:body>${body.join('')}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`,
      'word/styles.xml':styles
    });
  }

  function download(blob, filename){
    const anchor=document.createElement('a');
    const url=URL.createObjectURL(blob);
    anchor.href=url;
    anchor.download=filename;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  window.WordMath={create,download};
})();

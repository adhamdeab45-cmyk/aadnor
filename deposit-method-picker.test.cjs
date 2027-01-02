const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

test('deposit picker offers visible active methods and blocks unconfigured submissions',()=>{
  const html=fs.readFileSync(require('node:path').join(__dirname,'app.html'),'utf8');
  const block=html.slice(html.indexOf('    function availableDepositMethods()'),html.indexOf("    $('sendDepositBtn').onclick"));
  class Element {
    constructor(){this.children=[];this.dataset={};this.attributes={};}
    append(...nodes){this.children.push(...nodes)}
    replaceChildren(...nodes){this.children=nodes}
    setAttribute(k,v){this.attributes[k]=v}
    focus(){}
  }
  const elements=Object.fromEntries(['manualDepositMethod','sendDepositBtn','depositMethodChoices','manualDepositCard','depositAmount'].map(id=>[id,new Element()]));
  const context={window:{},document:{createElement:()=>new Element()},$:id=>elements[id],money:v=>String(v),methodCategory:m=>m.category||'usd',
    adnorPaymentMethodsLoaded:true,selectedDepositMethodId:'',methodAllowed:(m,mode)=>m.active!==false&&m.type===mode,
    methods:[{id:'ok',name:'USDT',type:'deposit',address:'configured'},{id:'off',type:'deposit',active:false,address:'other'},{id:'empty',type:'deposit',address:''},{id:'bank',type:'deposit',category:'bank',address:'configured'},{id:'hidden',type:'deposit',depositVisible:false,address:'configured'}]};
  vm.runInNewContext(block,context);
  context.renderManualDepositMethod();
  assert.equal(elements.manualDepositCard.hidden,true);
  const option=elements.depositMethodChoices.children[0].children[0];
  option.onclick();
  assert.equal(elements.manualDepositCard.hidden,false);
  assert.equal(context.manualDepositMethod().id,'ok');
  assert.equal(context.availableDepositMethods().length,3);
  elements.depositMethodChoices.children[0].children[1].onclick();
  assert.equal(context.manualDepositMethod().id,'empty');
  assert.equal(elements.sendDepositBtn.disabled,true);
  elements.depositMethodChoices.children[0].children[2].onclick();
  assert.equal(context.manualDepositMethod().id,'bank');
  context.methods[3].address='';
  assert.equal(context.availableDepositMethods().length,3);
});

test('withdrawal shows direct visible methods and opens the form',()=>{
  const html=fs.readFileSync(require('node:path').join(__dirname,'app.html'),'utf8');
  const block=html.slice(html.indexOf('    function renderMethods(){'),html.indexOf('    function getAgentContact'));
  class Element {
    constructor(){this.children=[];this.dataset={};this.classList={toggle:(k,v)=>this.hidden=v,add:()=>{}}}
    replaceChildren(){this.children=[]}
    append(x){this.children.push(x)}
    setAttribute(k,v){this[k]=v}
  }
  const elements=Object.fromEntries(['withdrawMethods','withdrawFormBlock','withdrawMethodDetails'].map(id=>[id,new Element()]));
  const ctx={document:{createElement:()=>new Element()},$:id=>elements[id],renderManualDepositMethod(){},clearWithdrawStatus(){},updateWithdrawReceiverFields(){},
    adnorPaymentMethodsLoaded:true,withdrawMethod:'',methodAllowed:(m,mode)=>m.active!==false,
    getMethod:id=>({id}),methods:[{id:'bank',name:'Bank'},{id:'sham',name:'Sham Cash',withdrawVisible:false},{id:'eth',name:'Ethereum'}]};
  vm.runInNewContext(block,ctx);ctx.renderMethods();
  assert.equal(elements.withdrawMethods.children.length,2);
  assert.equal(elements.withdrawFormBlock.hidden,true);
  elements.withdrawMethods.children[1].onclick();
  assert.equal(ctx.withdrawMethod,'eth');
  assert.equal(elements.withdrawFormBlock.hidden,false);
});

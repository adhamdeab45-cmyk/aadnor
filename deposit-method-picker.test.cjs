const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

test('deposit picker only offers configured active methods and reveals selection',()=>{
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
  assert.equal(context.availableDepositMethods().length,2);
  elements.depositMethodChoices.children[0].children[1].onclick();
  assert.equal(context.manualDepositMethod().id,'bank');
  context.methods[3].address='';
  assert.equal(context.availableDepositMethods().length,1);
});

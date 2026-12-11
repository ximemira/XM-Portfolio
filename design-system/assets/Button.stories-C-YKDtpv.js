import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-DLMU9mbt.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";var i,a,o,s,c;function l(){return(l=e((()=>{i=`_root_k2enk_1`,a=`_primary_k2enk_38`,o=`_accent_k2enk_46`,s=`_secondary_k2enk_54`,c={root:i,primary:a,accent:o,secondary:s}})))()}function u(e){let t=e.variant??`primary`,n=`${c.root} ${c[t]}`;if(e.href!==void 0){let{href:t,external:r=!1,children:i}=e;return(0,d.jsxs)(`a`,{className:n,href:t,...r?{target:`_blank`,rel:`noopener noreferrer`}:{},children:[i,r?(0,d.jsx)(`span`,{className:`visually-hidden`,children:`, opens in a new tab`}):null]})}let{type:r=`button`,disabled:i=!1,onClick:a,children:o}=e;return(0,d.jsx)(`button`,{className:n,type:r,disabled:i,onClick:a,children:o})}var d;function f(){return(f=e((()=>{l(),d=r()})))()}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{t(),f(),n(),{expect:p,fn:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Primitives/Button`,component:u,args:{children:`View my work`}},v={args:{variant:`primary`}},y={args:{variant:`accent`}},b={args:{variant:`secondary`}},x={args:{disabled:!0}},S={args:{href:`/work/`,children:`Selected work`}},C={args:{href:`https://www.linkedin.com/`,external:!0,variant:`secondary`,children:`LinkedIn`}},w={args:{variant:`secondary`},globals:{backgrounds:{value:`mint`}}},T={args:{variant:`primary`},globals:{backgrounds:{value:`yellow`}}},E=m(),D=m(),O={args:{onClick:E,children:`Unlock`},beforeEach:()=>E.mockClear(),play:async({canvasElement:e})=>{let t=g(e).getByRole(`button`,{name:`Unlock`});await h.click(t),await p(E).toHaveBeenCalledTimes(1),await h.tab(),await h.tab({shift:!0}),await p(t).toHaveFocus(),await h.keyboard(`{Enter}`),await p(E).toHaveBeenCalledTimes(2)}},k={args:{onClick:D,disabled:!0,children:`Unlock`},beforeEach:()=>D.mockClear(),play:async({canvasElement:e})=>{await h.click(g(e).getByRole(`button`)),await p(D).not.toHaveBeenCalled()}},A=[`Primary`,`Accent`,`Secondary`,`Disabled`,`AsLink`,`ExternalLink`,`OnMint`,`OnYellow`,`ClickAndKeyboard`,`DisabledDoesNothing`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { variant: 'primary' } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { variant: 'accent' } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { variant: 'secondary' } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { href: '/work/', children: 'Selected work' } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { href: 'https://www.linkedin.com/', external: true, variant: 'secondary', children: 'LinkedIn' },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { variant: 'secondary' },
  globals: { backgrounds: { value: 'mint' } },
}`,...w.parameters?.docs?.source},description:{story:`Accent and secondary sit on the surfaces they are designed for: check contrast and focus on each.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { variant: 'primary' },
  globals: { backgrounds: { value: 'yellow' } },
}`,...T.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { onClick: onUnlock, children: 'Unlock' },
  beforeEach: () => onUnlock.mockClear(),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Unlock' });
    await userEvent.click(button);
    await expect(onUnlock).toHaveBeenCalledTimes(1);
    await userEvent.tab(); // moves focus away
    await userEvent.tab({ shift: true }); // and back to the button
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(onUnlock).toHaveBeenCalledTimes(2);
  },
}`,...O.parameters?.docs?.source},description:{story:"Interaction test: runs in the browser as part of `npm run test:stories`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { onClick: onNever, disabled: true, children: 'Unlock' },
  beforeEach: () => onNever.mockClear(),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button'));
    await expect(onNever).not.toHaveBeenCalled();
  },
}`,...k.parameters?.docs?.source}}}})))()}j();export{y as Accent,S as AsLink,O as ClickAndKeyboard,x as Disabled,k as DisabledDoesNothing,C as ExternalLink,w as OnMint,T as OnYellow,v as Primary,b as Secondary,A as __namedExportsOrder,_ as default};
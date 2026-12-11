import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{t as n}from"./Heading-U3u4DqE9.js";import{t as r}from"./Heading-BTVGe67Q.js";import{t as i}from"./Text-DH06W3v1.js";import{t as a}from"./Text-CYkTHthZ.js";import{t as o}from"./Container-vgGcxa2i.js";import{n as s,r as c,t as l}from"./Grid-Dm8Hntsf.js";import{t as u}from"./Container-CGWWRSMO.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{c(),u(),r(),a(),d=t(),f={title:`Layout/Grid`,component:l,parameters:{layout:`fullscreen`},args:{children:null}},p={render:e=>(0,d.jsx)(o,{children:(0,d.jsxs)(l,{...e,children:[(0,d.jsx)(s,{span:7,children:(0,d.jsx)(n,{level:2,children:`Findings state conclusions, not topics.`})}),(0,d.jsx)(s,{span:5,children:(0,d.jsx)(i,{children:`Supporting text sits on the right five columns and stays flush-left.`})})]})})},m={render:e=>(0,d.jsx)(o,{children:(0,d.jsx)(l,{...e,children:(0,d.jsx)(s,{span:8,start:3,children:(0,d.jsx)(i,{children:`This block starts on column 3, so two columns stay empty on the left.`})})})})},h={render:e=>(0,d.jsx)(o,{children:(0,d.jsx)(l,{...e,children:[`Background`,`Problem`,`Aim`].map(e=>(0,d.jsxs)(s,{span:4,children:[(0,d.jsx)(n,{level:3,children:e}),(0,d.jsx)(i,{children:`One short paragraph.`})]},e))})})},g={...p,globals:{backgrounds:{value:`mint`}}},_=[`SevenFive`,`EmptyColumnLeft`,`ThreeColumns`,`OnMint`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container>
      <Grid {...args}>
        <GridItem span={7}>
          <Heading level={2}>Findings state conclusions, not topics.</Heading>
        </GridItem>
        <GridItem span={5}>
          <Text>Supporting text sits on the right five columns and stays flush-left.</Text>
        </GridItem>
      </Grid>
    </Container>
  ),
}`,...p.parameters?.docs?.source},description:{story:`Unequal split: the heavy element (type) takes 7 columns, the supporting text 5.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container>
      <Grid {...args}>
        <GridItem span={8} start={3}>
          <Text>This block starts on column 3, so two columns stay empty on the left.</Text>
        </GridItem>
      </Grid>
    </Container>
  ),
}`,...m.parameters?.docs?.source},description:{story:"`start` leaves an empty column: white space is structure.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container>
      <Grid {...args}>
        {['Background', 'Problem', 'Aim'].map((t) => (
          <GridItem key={t} span={4}>
            <Heading level={3}>{t}</Heading>
            <Text>One short paragraph.</Text>
          </GridItem>
        ))}
      </Grid>
    </Container>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...SevenFive,
  globals: { backgrounds: { value: 'mint' } },
}`,...g.parameters?.docs?.source}}}})))()}v();export{m as EmptyColumnLeft,g as OnMint,p as SevenFive,h as ThreeColumns,_ as __namedExportsOrder,f as default};
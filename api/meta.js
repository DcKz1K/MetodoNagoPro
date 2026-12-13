// Função serverless Vercel. O token nunca chega ao navegador.
const EVENTS=new Set(['PageView','ViewContent']);
export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).json({error:'Método não permitido'});
  const pixel=process.env.META_PIXEL_ID,token=process.env.META_ACCESS_TOKEN;
  if(!pixel||!token)return res.status(503).json({error:'Rastreamento não configurado'});
  if(!/^\d{5,20}$/.test(pixel))return res.status(503).json({error:'ID inválido'});
  try{
    const host=req.headers.host; const origin=req.headers.origin;
    if(!origin||new URL(origin).host!==host)return res.status(403).json({error:'Origem inválida'});
    if(Number(req.headers['content-length']||0)>8192)return res.status(413).json({error:'Payload grande demais'});
    const body=typeof req.body==='string'?JSON.parse(req.body):req.body;
    if(!body||!EVENTS.has(body.event_name)||typeof body.event_id!=='string'||!/^[-\w]{8,100}$/.test(body.event_id))return res.status(400).json({error:'Evento inválido'});
    const source=new URL(body.event_source_url);if(source.host!==host||source.protocol!=='https:')return res.status(400).json({error:'URL inválida'});
    const custom={};const input=body.custom_data||{};
    if(typeof input.value==='number'&&Number.isFinite(input.value)&&input.value>=0&&input.value<10000)custom.value=input.value;
    if(input.currency==='BRL')custom.currency='BRL';
    if(typeof input.content_name==='string')custom.content_name=input.content_name.slice(0,120);
    if(input.content_type==='product')custom.content_type='product';
    if(Array.isArray(input.content_ids))custom.content_ids=input.content_ids.filter(x=>typeof x==='string').slice(0,5).map(x=>x.slice(0,80));
    const user={};const ip=String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'').split(',')[0].trim();if(ip)user.client_ip_address=ip;
    if(req.headers['user-agent'])user.client_user_agent=String(req.headers['user-agent']).slice(0,500);
    for(const k of ['fbp','fbc'])if(typeof body[k]==='string'&&/^fb\.\d+\.\d+\.[\w.-]{1,250}$/.test(body[k]))user[k]=body[k];
    const payload={data:[{event_name:body.event_name,event_time:Math.floor(Date.now()/1000),event_id:body.event_id,action_source:'website',event_source_url:source.origin+source.pathname,user_data:user,custom_data:custom}]};
    if(process.env.META_TEST_EVENT_CODE)payload.test_event_code=process.env.META_TEST_EVENT_CODE;
    const response=await fetch(`https://graph.facebook.com/v23.0/${pixel}/events`,{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`},body:JSON.stringify(payload),signal:AbortSignal.timeout(6000)});
    if(!response.ok)return res.status(502).json({error:'Evento não aceito pela Meta'});
    return res.status(200).json({ok:true});
  }catch{return res.status(400).json({error:'Não foi possível processar o evento'})}
}

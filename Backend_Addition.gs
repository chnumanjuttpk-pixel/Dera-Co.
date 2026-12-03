// Append to existing Code.gs. Set CRM_BRIDGE_SECRET in Script Properties first.
function doPost(e) {
 const out = x => ContentService.createTextOutput(JSON.stringify(x)).setMimeType(ContentService.MimeType.JSON);
 try {
  const q=JSON.parse(e.postData.contents), secret=PropertiesService.getScriptProperties().getProperty('CRM_BRIDGE_SECRET');
  if(!secret || !constantTimeEqual_(q.secret||'',secret)) return out({ok:false,error:'Unauthorized'});
  const methods={apiPinLogin,apiGetWorkspace,apiSaveWorkspace,apiLogout};
  if(!Object.prototype.hasOwnProperty.call(methods,q.method)||!Array.isArray(q.args))return out({ok:false,error:'Invalid request'});
  return out({ok:true,result:methods[q.method].apply(null,q.args)});
 } catch(err){return out({ok:false,error:String(err.message||'Request failed')});}
}

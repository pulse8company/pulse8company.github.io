if (new URLSearchParams(location.search).get('game') === 'feed-the-animals') {
  const app = document.querySelector('#contact-form input[name="app"]');
  if (app && !app.value) app.value = new URL('index.html#feed-the-animals', location.href).href;
}
const translateMail=window.pulse8Translate||((text)=>text);
document.getElementById('contact-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const body=`${translateMail('Name:')} ${data.get('name')}\n${translateMail('Email:')} ${data.get('email')}\n${translateMail('App:')} ${data.get('app')||translateMail('Not provided')}\n\n${data.get('message')}`;const link=document.getElementById('email-draft');link.href='mailto:pulse8company@gmail.com?subject='+encodeURIComponent(translateMail('Pulse8 enquiry')+' — '+data.get('topic'))+'&body='+encodeURIComponent(body);link.hidden=false;document.getElementById('form-status').textContent='Your draft is ready. Open it below, then review and send from your email app. Nothing has been sent yet.';});

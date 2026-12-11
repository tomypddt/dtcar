'use client';
import Link from 'next/link';
import {analyticsPageLocation} from '@/app/data/analytics-page-location';
import {useEffect,useSyncExternalStore} from 'react';
import {usePathname} from 'next/navigation';
const key='dtcar_analytics_choice';
export const measurementId='G-NMJEB0W2HP';
type AnalyticsWindow=Window&{dataLayer?:unknown[];gtag?:(...args:unknown[])=>void};
function subscribe(callback:()=>void){window.addEventListener('dtcar-consent',callback);window.addEventListener('storage',callback);return()=>{window.removeEventListener('dtcar-consent',callback);window.removeEventListener('storage',callback);};}
function choice(){try{return localStorage.getItem(key)||'unset';}catch{return 'unset';}}
function save(value:string){try{localStorage.setItem(key,value);}catch{}window.dispatchEvent(new Event('dtcar-consent'));}
export default function Analytics({language='en'}:{language?:string}){
 const consent=useSyncExternalStore(subscribe,choice,()=> 'pending');const path=usePathname();
 const vi=language==='vi'||!!path&&(/^\/(travel|products-services\/tour-philippines)(\/|$)/.test(path)||path.startsWith('/news/dt-tour-philippines-curated-journeys'));
 useEffect(()=>{const w=window as AnalyticsWindow;if(consent!=='yes')return;w.dataLayer=w.dataLayer||[];if(!w.gtag){w.gtag=function(){
// gtag uses the standard arguments-shaped queue entry.
// eslint-disable-next-line prefer-rest-params
w.dataLayer?.push(arguments);
};w.gtag('js',new Date());w.gtag('config',measurementId,{send_page_view:false,page_location:analyticsPageLocation(window.location),allow_google_signals:false,allow_ad_personalization_signals:false});const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;document.head.appendChild(script);}w.gtag('event','page_view',{send_to:measurementId,page_location:analyticsPageLocation(window.location),page_referrer:document.referrer?new URL(document.referrer).origin:'',page_title:document.title});},[consent,path]);
 useEffect(()=>{
   function driveClick(event: MouseEvent) {
     const link=event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href*="#test-drive"]') : null;
     if (!link || link.origin !== location.origin || link.hash !== "#test-drive") return;
     const position=link.dataset.drivePosition || "guide";
     try {
       sessionStorage.setItem("dtcar_drive_entry", JSON.stringify({page:link.pathname,source:location.pathname,position,time:Date.now()}));
       if (localStorage.getItem(key)!=="yes") return;
       (window as AnalyticsWindow).gtag?.("event","dtcar_contact_click",{send_to:measurementId,contact_method:"test_drive_form",form_name:"test_drive",vehicle_model:link.dataset.driveModel||"Undecided",form_language:document.querySelector("#test-drive")?.getAttribute("lang")||new URL(link.href).searchParams.get("lang")||"en",source_path:location.pathname,cta_position:position,page_path:location.pathname,page_location:analyticsPageLocation(location)});
     } catch { /* Browser storage may be unavailable. */ }
   }
   document.addEventListener("click",driveClick);
   return ()=>document.removeEventListener("click",driveClick);
 },[]);
 const revoke=()=>{save('no');window.location.reload();};
 if(consent==='pending')return null;
 return <>{consent==='unset'?<aside className="analyticsChoice" aria-label={vi?"Tùy chọn đo lường":"Analytics preference"}><p>{vi?'Bạn có đồng ý dùng cookie Google Analytics tùy chọn để đo lượt truy cập, lượt nhấn nút liên hệ và yêu cầu lái thử gửi thành công? ':'Allow optional Google Analytics cookies to help us measure visits, contact clicks and successful test drive requests? '}<Link href="/privacy/">{vi?'Chi tiết quyền riêng tư':'Privacy details'}</Link></p><div><button onClick={()=>save('yes')}>{vi?'Đồng ý':'Allow analytics'}</button><button onClick={()=>save('no')}>{vi?'Không, cảm ơn':'No thanks'}</button></div></aside>:<button className="analyticsSettings" onClick={()=>consent==='yes'?revoke():save('unset')}>{consent==='yes'?(vi?'Tắt đo lường':'Turn off analytics'):(vi?'Tùy chọn đo lường':'Analytics settings')}</button>}</>;
}

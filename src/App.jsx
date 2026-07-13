import { useEffect, useState } from 'react'
import { supabase, isConfigured } from './lib/supabase'
import Layout from './components/Layout'
import Auth from './pages/Auth'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Diagnostico from './pages/Diagnostico'
import Deudas from './pages/Deudas'
import Compra from './pages/Compra'
import Prestamos from './pages/Prestamos'
import Ahorro from './pages/Ahorro'
import Gastos from './pages/Gastos'

export default function App() {
  const [session,setSession]=useState(null)
  const [loading,setLoading]=useState(true)
  const [page,setPage]=useState('dashboard')
  const [profile,setProfile]=useState(null)
  const [debts,setDebts]=useState([])
  const [expenses,setExpenses]=useState([])
  const [goals,setGoals]=useState([])

  useEffect(()=>{
    if(!isConfigured){setLoading(false);return}
    supabase.auth.getSession().then(({data})=>{setSession(data.session);setLoading(false)})
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>setSession(s))
    return ()=>subscription.unsubscribe()
  },[])

  useEffect(()=>{ if(session?.user) loadData() },[session?.user?.id])

  async function loadData(){
    const uid=session.user.id
    const [{data:p},{data:d},{data:e},{data:g}]=await Promise.all([
      supabase.from('profiles').select('*').eq('id',uid).maybeSingle(),
      supabase.from('debts').select('*').order('created_at',{ascending:false}),
      supabase.from('expenses').select('*').order('spent_at',{ascending:false}),
      supabase.from('savings_goals').select('*').order('created_at',{ascending:false}),
    ])
    setProfile(p||{id:uid,full_name:session.user.user_metadata?.full_name||'',monthly_income:0,monthly_expenses:0,savings:0,onboarding_completed:false,currency:'PEN'})
    setDebts(d||[]);setExpenses(e||[]);setGoals(g||[])
  }

  const saveProfile=async values=>{
    const payload={
      id:session.user.id,
      ...values,
      monthly_income:Number(values.monthly_income||0),
      monthly_expenses:Number(values.monthly_expenses||0),
      savings:Number(values.savings||0),
      cards_count:Number(values.cards_count||profile?.cards_count||0),
      updated_at:new Date().toISOString()
    }
    const {data,error}=await supabase.from('profiles').upsert(payload).select().single()
    if(error)return alert(error.message)
    setProfile(data)
    return data
  }

  const completeOnboarding=async values=>{
    const saved = await saveProfile({...values,onboarding_completed:true})
    if(saved) setPage('dashboard')
  }

  const addDebt=async v=>{const {data,error}=await supabase.from('debts').insert({user_id:session.user.id,...v,balance:Number(v.balance),rate:Number(v.rate),min_payment:Number(v.min_payment)}).select().single();if(error)return alert(error.message);setDebts([data,...debts])}
  const removeDebt=async id=>{await supabase.from('debts').delete().eq('id',id);setDebts(debts.filter(x=>x.id!==id))}
  const addExpense=async v=>{const {data,error}=await supabase.from('expenses').insert({user_id:session.user.id,...v,amount:Number(v.amount)}).select().single();if(error)return alert(error.message);setExpenses([data,...expenses])}
  const removeExpense=async id=>{await supabase.from('expenses').delete().eq('id',id);setExpenses(expenses.filter(x=>x.id!==id))}
  const addGoal=async v=>{const {data,error}=await supabase.from('savings_goals').insert({user_id:session.user.id,...v,target_amount:Number(v.target_amount),current_amount:Number(v.current_amount||0)}).select().single();if(error)return alert(error.message);setGoals([data,...goals])}
  const removeGoal=async id=>{await supabase.from('savings_goals').delete().eq('id',id);setGoals(goals.filter(x=>x.id!==id))}

  if(loading)return <div className="loading">Cargando No Te Quedes Misio...</div>
  if(!session)return <Auth/>
  if(!profile)return <div className="loading">Preparando tu panel...</div>
  if(!profile.onboarding_completed)return <Onboarding profile={profile} onComplete={completeOnboarding}/>

  const props={profile,debts,expenses,goals,setPage}
  let content
  if(page==='diagnostico')content=<Diagnostico {...props} onSave={async v=>{await saveProfile(v);alert('Diagnóstico guardado.')}}/>
  else if(page==='deudas')content=<Deudas {...props} addDebt={addDebt} removeDebt={removeDebt}/>
  else if(page==='compra')content=<Compra {...props}/>
  else if(page==='prestamos')content=<Prestamos {...props}/>
  else if(page==='ahorro')content=<Ahorro {...props} addGoal={addGoal} removeGoal={removeGoal}/>
  else if(page==='gastos')content=<Gastos {...props} addExpense={addExpense} removeExpense={removeExpense}/>
  else content=<Dashboard {...props}/>

  return <Layout page={page} setPage={setPage} user={session.user} profile={profile} onLogout={()=>supabase.auth.signOut()}>{content}</Layout>
}

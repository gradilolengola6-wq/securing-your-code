import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const initial = [
  { id: '1', phone: '+243 812 345 678', message: 'Votre rendez-vous est confirmé pour demain à 10 h.', time: 'Aujourd’hui · 09:42' },
  { id: '2', phone: '+243 997 120 456', message: 'Bonjour, votre colis est prêt à être récupéré.', time: 'Hier · 16:18' },
];

export default function App() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState(initial);
  const [notice, setNotice] = useState('');
  const validPhone = /^\+?[0-9 ()-]{8,20}$/.test(phone.trim());
  const canSend = validPhone && !!message.trim() && message.length <= 160;

  function sendMessage() {
    if (!canSend) {
      setNotice(!validPhone ? 'Entre un numéro valide, avec son indicatif pays.' : 'Ajoute un message de 160 caractères maximum.');
      return;
    }
    const time = `Aujourd’hui · ${new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
    setHistory([{ id: String(Date.now()), phone: phone.trim(), message: message.trim(), time }, ...history]);
    setPhone(''); setMessage(''); setNotice('Notification simulée avec succès. Aucun SMS réel n’a été envoyé.');
  }

  return <SafeAreaView style={s.safe}>
    <StatusBar barStyle="light-content" backgroundColor="#101827" />
    <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">
      <View style={s.topbar}><View style={s.mark}><Text style={s.markText}>↗</Text></View><Text style={s.brand}>PING<Text style={{ color: '#C7F36B' }}>.</Text></Text><View style={s.mode}><View style={s.dot}/><Text style={s.modeText}>MODE TEST</Text></View></View>
      <View style={s.hero}><Text style={s.eyebrow}>MESSAGERIE · SMS</Text><Text style={s.title}>Un message.{ '\n' }<Text style={{ color: '#C7F36B' }}>Un instant.</Text></Text><Text style={s.subtitle}>Envoie une notification rapidement, sans détour.</Text></View>
      <View style={s.card}>
        <View style={s.cardHeading}><Text style={s.cardTitle}>Nouvelle notification</Text><View style={s.step}><Text style={s.stepText}>01 / 01</Text></View></View>
        <Text style={s.label}>NUMÉRO DE TÉLÉPHONE</Text>
        <View style={s.phoneInput}><Text style={s.phoneGlyph}>＋</Text><TextInput accessibilityLabel="Numéro de téléphone" placeholder="243 000 000 000" placeholderTextColor="#7B8798" keyboardType="phone-pad" value={phone} onChangeText={v => {setPhone(v);setNotice('');}} style={s.input} maxLength={20}/></View>
        <Text style={s.hint}>Indicatif pays inclus · ex. +243</Text>
        <View style={s.messageHeader}><Text style={s.label}>TON MESSAGE</Text><Text style={s.counter}>{message.length} / 160</Text></View>
        <TextInput accessibilityLabel="Contenu du message" placeholder="Écris ta notification ici…" placeholderTextColor="#7B8798" value={message} onChangeText={v => {setMessage(v);setNotice('');}} style={s.messageInput} multiline maxLength={160} textAlignVertical="top"/>
        <TouchableOpacity style={[s.sendButton,!canSend&&s.disabled]} onPress={sendMessage} activeOpacity={0.8}><Text style={[s.sendText,!canSend&&s.disabledText]}>Simuler l’envoi</Text><Text style={[s.arrow,!canSend&&s.disabledText]}>↗</Text></TouchableOpacity>
        {notice ? <Text accessibilityLiveRegion="polite" style={s.notice}>{notice}</Text> : null}
        <View style={s.disclaimer}><Text style={s.info}>ⓘ</Text><Text style={s.disclaimerText}>Mode démo : aucun SMS ne sera envoyé ni facturé.</Text></View>
      </View>
      <View style={s.historyHeader}><View><Text style={s.eyebrow}>ACTIVITÉ</Text><Text style={s.historyTitle}>Récemment</Text></View><View style={s.count}><Text style={s.countText}>{history.length} messages</Text></View></View>
      <View style={s.historyList}>{history.slice(0,5).map(item=><View style={s.historyItem} key={item.id}><View style={s.historyIcon}><Text style={s.historyIconText}>↗</Text></View><View style={s.historyCopy}><View style={s.historyTop}><Text style={s.historyPhone}>{item.phone}</Text><Text style={s.status}>Simulé</Text></View><Text style={s.historyMessage} numberOfLines={1}>{item.message}</Text><Text style={s.time}>{item.time}</Text></View></View>)}</View>
      <Text style={s.footer}>SIMPLE. RAPIDE. SANS SURPRISE.</Text>
    </ScrollView>
  </SafeAreaView>;
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#101827'},container:{paddingHorizontal:22,paddingBottom:38,maxWidth:620,width:'100%',alignSelf:'center'},topbar:{height:74,flexDirection:'row',alignItems:'center'},mark:{width:34,height:34,borderRadius:11,backgroundColor:'#C7F36B',alignItems:'center',justifyContent:'center',marginRight:10},markText:{fontSize:22,color:'#101827',fontWeight:'900'},brand:{fontSize:19,color:'#F3F6FB',fontWeight:'900',letterSpacing:1.7},mode:{marginLeft:'auto',borderColor:'#344156',borderWidth:1,borderRadius:20,paddingVertical:7,paddingHorizontal:10,flexDirection:'row',alignItems:'center',gap:6},dot:{width:6,height:6,borderRadius:4,backgroundColor:'#C7F36B'},modeText:{color:'#AAB4C4',fontSize:9,fontWeight:'800',letterSpacing:1},hero:{paddingTop:25,paddingBottom:27},eyebrow:{color:'#A7C76B',fontSize:10,fontWeight:'800',letterSpacing:2},title:{color:'#F5F7FA',fontSize:39,lineHeight:45,fontWeight:'800',letterSpacing:-1.5,marginTop:10},subtitle:{color:'#9BA7B8',fontSize:14,marginTop:12,lineHeight:21},card:{backgroundColor:'#1A2535',borderRadius:19,borderWidth:1,borderColor:'#29364A',padding:19},cardHeading:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:24},cardTitle:{color:'#F4F6FA',fontSize:17,fontWeight:'700'},step:{backgroundColor:'#263448',borderRadius:7,paddingHorizontal:9,paddingVertical:6},stepText:{color:'#AAB7C9',fontSize:9,fontWeight:'800',letterSpacing:1},label:{color:'#A8B3C3',fontSize:9,fontWeight:'800',letterSpacing:1.4},phoneInput:{height:51,marginTop:9,borderColor:'#39485C',borderWidth:1,borderRadius:10,flexDirection:'row',alignItems:'center',paddingHorizontal:13,backgroundColor:'#151F2E'},phoneGlyph:{color:'#C7F36B',fontSize:17,marginRight:10,fontWeight:'700'},input:{flex:1,color:'#F4F6FA',fontSize:15,height:'100%'},hint:{color:'#718096',fontSize:11,marginTop:7,marginBottom:22},messageHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},counter:{color:'#77869A',fontSize:10,fontWeight:'700'},messageInput:{minHeight:106,marginTop:9,borderColor:'#39485C',borderWidth:1,borderRadius:10,backgroundColor:'#151F2E',padding:13,color:'#F4F6FA',fontSize:14,lineHeight:21},sendButton:{height:52,borderRadius:10,backgroundColor:'#C7F36B',marginTop:17,paddingHorizontal:16,flexDirection:'row',alignItems:'center',justifyContent:'center'},disabled:{backgroundColor:'#334153'},sendText:{color:'#172019',fontSize:14,fontWeight:'800'},disabledText:{color:'#8491A2'},arrow:{color:'#172019',fontSize:19,fontWeight:'800',position:'absolute',right:16},notice:{color:'#D4EBA4',fontSize:12,lineHeight:18,marginTop:11},disclaimer:{flexDirection:'row',alignItems:'center',borderTopColor:'#303D50',borderTopWidth:1,marginTop:16,paddingTop:13,gap:8},info:{color:'#9DAABD',fontSize:13},disclaimerText:{color:'#9DAABD',fontSize:11,flexShrink:1},historyHeader:{flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between',marginTop:31,marginBottom:13},historyTitle:{color:'#F4F6FA',fontSize:21,fontWeight:'700',marginTop:5},count:{paddingHorizontal:10,paddingVertical:6,borderRadius:15,backgroundColor:'#1B2738',marginBottom:2},countText:{color:'#AAB7C9',fontSize:10,fontWeight:'700'},historyList:{borderTopColor:'#29364A',borderTopWidth:1},historyItem:{flexDirection:'row',paddingVertical:15,borderBottomColor:'#29364A',borderBottomWidth:1,gap:12},historyIcon:{width:36,height:36,borderRadius:12,alignItems:'center',justifyContent:'center',backgroundColor:'#263448'},historyIconText:{color:'#C7F36B',fontSize:18,fontWeight:'800'},historyCopy:{flex:1,minWidth:0},historyTop:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:6},historyPhone:{color:'#E8ECF2',fontSize:13,fontWeight:'700'},status:{color:'#C7F36B',fontSize:9,fontWeight:'700'},historyMessage:{color:'#9BA7B8',fontSize:12,marginTop:5},time:{color:'#68778B',fontSize:10,marginTop:5},footer:{color:'#5D6A7D',textAlign:'center',fontSize:9,fontWeight:'800',letterSpacing:2,marginTop:27}
});

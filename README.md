# Frontend – Dashboard Broker IA

Frontend do módulo **Broker IA**, desenvolvido em **Next.js (App Router)** com **Tailwind CSS v4**.  
Este repositório contém a implementação inicial da tela de dashboard para avaliação e revisão do time.

---

## ✨ Tecnologias
- **Next.js 16**
- **React**
- **TypeScript**
- **Tailwind CSS v4**
- **Lucide Icons**
- **Git / GitHub**

---

## 📂 Estrutura principal
src/
├─ app/
│ ├─ layout.tsx
│ ├─ globals.css
│ └─ dashboard/
│ └─ broker-ia/
│ └─ page.tsx
│
├─ components/
│ └─ ui/
│ └─ FeatureCard.tsx


---

## 🧠 Sobre a tela
- Tela de **dashboard** com cards totalmente clicáveis
- Layout **responsivo** (mobile / tablet / desktop)
- Cards com:
  - ícone
  - título
  - descrição
  - estados *ativo* e *muted*
  - efeito de hover com **escala leve + sombra**

---

## ▶️ Como rodar o projeto
```bash
npm install
npm run dev

http://localhost:3000/dashboard/broker-ia

📌 Observações

Este repositório é destinado à revisão de código

Após aprovação, o desenvolvimento seguirá no repositório principal, em branch dedicada
import { useState } from "react";
import { FaCheck } from "react-icons/fa";
import S from "./voluntario.module.scss";

export default function Voluntario() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: name === "telefone" ? value.replace(/\D/g, "") : value,
    });
  }

const formValido =
    form.nome.trim() &&
    form.email.trim() &&
    form.telefone.trim() &&
    form.mensagem.trim();

  function handleSubmit(e) {
    e.preventDefault();
    if (!formValido) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setForm({
        nome: "",
        email: "",
        telefone: "",
        mensagem: "",
      });
    }, 1200);
  }


  return (
    <main>
      <section className={S.voluntario}>
        <h2>Seja Voluntário</h2>
        <p className={S.voluntario_text}>
          Junte-se a nós e faça a diferença na vida de pessoas que precisam
        </p>

        <div className={S.voluntario_cards}>
          <article className={S.voluntario_card}>
            <h3>Impacto Direto</h3>
            <p>Sua dedicação salva vidas e transforma comunidades</p>
          </article>

          <article className={S.voluntario_card}>
            <h3>Crescimento Pessoal</h3>
            <p>Desenvolva habilidades e cresça profissionalmente</p>
          </article>

          <article className={S.voluntario_card}>
            <h3>Comunidade</h3>
            <p>Faça parte de uma rede de profissionais comprometidos</p>
          </article>
        </div>
      </section>

      <section className={S.boxForm}>
        {!success ? (
          <form onSubmit={handleSubmit} className={S.form}>
            <h3>Inscrição para Voluntários</h3>

            <p className={S.formTitle}>Dados Pessoais</p>

            <div className={S.row}>
              <input
                name="nome"
                placeholder="Seu nome *"
                value={form.nome}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Seu email *"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <input
              name="telefone"
              placeholder="Seu telefone *"
              value={form.telefone}
              onChange={handleChange}
              required
            />

            <p className={S.formTitle}>Mensagem Adicional</p>

            <textarea
              name="mensagem"
              rows="4"
              placeholder="Conte-nos porque você quer ser voluntário..."
              value={form.mensagem}
              onChange={handleChange}
              required
            />

            <p className={S.info}>
              Entraremos em contato para mais informações
            </p>

             <button type="submit" disabled={loading}>
              {loading ? "Enviando..." : "Enviar Inscrição"}
            </button>
          </form>
        ) : (
          <div className={S.successBox}>
            <div className={S.check}>
              <FaCheck />
            </div>

            <p>
              Cadastro realizado com sucesso. <br />
              Entraremos em contato para mais informações.
            </p>

            <button onClick={() => setSuccess(false)}>
              Novo cadastro
            </button>
          </div>
        )}
      </section>
    </main>
  );
};


/**
 * Itaú — ajustes sobre o parser genérico, validados com extratos PJ reais de dois modelos:
 * - mensal: "extrato mensal ag ... cc ...", colunas "data | descrição | entradas | saídas | saldo";
 * - Itaú Empresas (internet): "Lançamentos do período: ...", colunas "Data | Lançamentos |
 *   Razão Social | CNPJ/CPF | Valor (R$) | Saldo (R$)", três linhas de saldo por dia e, no
 *   fim, o quadro "Saldo da conta corrente" (posição atual, não é movimento).
 *
 * Contas com aplicação automática (Aplic Aut Mais) mantêm um saldo fixo na conta corrente
 * (ex.: R$ 1,00) e mostram dois saldos diferentes:
 * - "Saldo anterior" e "Saldo final" = conta corrente + aplicações → não são o saldo da conta;
 * - "SALDO APLIC AUT MAIS" = saldo da aplicação → informativo;
 * - "SALDO TOTAL DISPONÍVEL DIA" = conta corrente + aplicações → informativo;
 * - coluna saldo, "Saldo em C/C" e "SALDO MOVIMENTAÇÃO CONTA" = saldo da conta corrente → é este que vai para o OFX.
 * Os resgates/aplicações automáticos ("Res Aplic Aut Mais", "Apl Aplic Aut Mais") são
 * movimentos reais da conta corrente e entram como lançamentos.
 * A página "Conta Corrente | Aplicações Automáticas" (movimentação do CDB) e as notas
 * explicativas não são importadas.
 */
import { createGenericParser } from '../generic';

export const itauParser = createGenericParser({
  id: 'itau',
  name: 'Itaú',
  bankCode: '341',
  ignore: [/^SDO CTA\/APL/, /^SALDO APLIC/, /^SALDO TOTAL DISPONIVEL/, /^SALDO ANTERIOR\b/, /^SALDO FINAL\b/],
  closingBalance: [/^SALDO EM C\/C\b/],
  stop: [/^CONTA CORRENTE \| APLICACOES AUTOMATICAS/, /^APLIC AUT MAIS\b/, /^TOTALIZADOR DE APLICACOES/, /^SALDO DA CONTA CORRENTE$/],
});

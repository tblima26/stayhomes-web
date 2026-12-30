"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "../../ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "../../ui/field"
import { Input } from "../../ui/input"
import { Label } from "../../ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select"
import { Textarea } from "../../ui/textarea"
import { z } from "zod"
import { useForm, Controller } from "react-hook-form"
import { DatePicker } from "./input-picker"
import { createLinkToWhatsapp } from "@/components/utils/utils"

const formSchema = z
  .object({
    name: z
      .string()
      .min(3, "O nome precisa ter ao menos 3 caracteres")
      .max(50, "O nome pode ter no máximo 50 caracteres"),
    email: z.string().email("Digite um e-mail válido"),
    tel: z
      .string()
      .min(10, "Telefone incompleto")
      .max(15, "Telefone muito longo"),
    company: z
      .string()
      .min(2, "Nome da empresa muito curto")
      .max(50, "Nome da empresa muito longo"),
    locInit: z.date(),
    locEnd: z.date(),
    family: z.coerce.number().min(1, "Nao podemos alugar para 0 pessoas"),
    subject: z.string().min(1, "Selecione um assunto"),
    message: z
      .string()
      .min(1, "A mensagem precisa ter ao menos 1 caracteres")
      .max(200, "A mensagem pode ter no máximo 200 caracteres"),
  })
  .refine((data) => data.locInit && data.locEnd, {
    message: "As duas datas são obrigatórias",
    path: ["locInit"],
  })
  .refine(
    (data) => {
      if (!data.locInit || !data.locEnd) return true 
      return data.locEnd > data.locInit 
    },
    {
      message: "A data de saída deve ser após a data de entrada",
      path: ["locEnd"],
    }
  )
export type FormSchema = z.output<typeof formSchema>
type FormInput = z.input<typeof formSchema>

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      tel: "",
      company: "",
      locInit: new Date(),
      locEnd: new Date(),
      family: 1,
      subject: "",
      message: "",
    },
  })

  function handleContactUs(data: FormSchema) {
    const m = createLinkToWhatsapp(data)
    window.open(m, "_blank")
  }

  return (
    <div className="col-span-2">
      <form
        className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10 dark:bg-slate-700"
        onSubmit={handleSubmit(handleContactUs)}
      >
        <FieldSet>
          <FieldLegend>Fale Conosco</FieldLegend>
          <FieldGroup>
            <Field>
              <Label>Nome</Label>
              <Input {...register("name")} placeholder="Nome completo" />
              {errors.name && (
                <FieldError errors={[errors.name]} className="text-xs" />
              )}
            </Field>
            <Field>
              <Label>E-mail</Label>
              <Input
                {...register("email")}
                type="email"
                placeholder="seuemail@empresa.com"
              />
              {errors.email && <FieldError errors={[errors.email]} />}
            </Field>
            <div className="grid md:grid-cols-2 gap-7">
              <Field>
                <Label>Telefone</Label>
                <Input {...register("tel")} placeholder="(00)00000-0000" />
                {errors.tel && <FieldError errors={[errors.tel]} />}
              </Field>
              <Field>
                <Label>Empresa</Label>
                <Input {...register("company")} placeholder="Nome da empresa" />
                {errors.company && <FieldError errors={[errors.company]} />}
              </Field>
            </div>
          </FieldGroup>
        </FieldSet>
        <FieldSet>
          <FieldLegend>Detalhes da Estadia</FieldLegend>
          <FieldGroup>
            <FieldSet>
              <Controller
                name="locInit"
                control={control}
                render={({ field, fieldState }) => {
                  return (
                    <Field>
                      <Label>Data de Entrada</Label>
                      <DatePicker
                        {...field}
                        value={field.value}
                        onChange={field.onChange}
                      />
                      {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )
                }}
              />
              <Controller
                name="locEnd"
                control={control}
                render={({ field, fieldState }) => {
                  return (
                    <Field>
                      <Label>Data de Saida</Label>
                      <DatePicker
                        {...field}
                        value={field.value}
                        onChange={field.onChange}
                      />
                      {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )
                }}
              />
            </FieldSet>
            <div className="grid grid-cols-2 gap-5">
              <Controller
                name="family"
                control={control}
                render={({ field, fieldState }) => {
                  return (
                    <Field>
                      <Label>Pessoas</Label>
                      <Input
                        {...field}
                        value={field.value as number | string}
                        type="number"
                        placeholder="Número de pessoas"
                        min={1}
                        max={30}
                      />
                      {fieldState.error && (
                        <FieldError
                          errors={[fieldState.error]}
                          className="text-xs"
                        />
                      )}
                    </Field>
                  )
                }}
              />
              <Controller
                name="subject"
                control={control}
                render={({ field, fieldState }) => (
                  <Field>
                    <Label>Assunto</Label>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Opções..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="valores">
                          Consulta de valores
                        </SelectItem>
                        <SelectItem value="disponibilidade">
                          Disponibilidade das casas
                        </SelectItem>
                        <SelectItem value="parceria">
                          Parceria corporativa
                        </SelectItem>
                        <SelectItem value="visita">
                          Visita ou apresentação
                        </SelectItem>
                        <SelectItem value="contratos">
                          Dúvidas sobre contratos
                        </SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
          </FieldGroup>
        </FieldSet>
        <FieldSet className="md:col-span-2">
          <Controller
            name="message"
            control={control}
            render={({ field, fieldState }) => (
              <Field>
                <Label>Mensagem adicional</Label>
                <Textarea
                  {...field}
                  placeholder="Detalhes importantes ou solicitações específicas"
                  className="resize-none h-[12rem] md:h-[8rem] xl:h-[6rem]"
                  maxLength={200}
                />
                {fieldState.error && (
                  <FieldError errors={[fieldState.error]} className="text-xs" />
                )}
              </Field>
            )}
          />
        </FieldSet>
        <Button
          variant="default"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Enviando..." : "Enviar"}
        </Button>
        <Button variant="outline" type="button" onClick={() => reset()}>
          Limpar
        </Button>
      </form>
    </div>
  )
}

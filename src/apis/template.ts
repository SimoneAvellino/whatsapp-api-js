import { Template } from "../messages";

export interface API {

    /**
     * Creates a Whatsapp template
     * 
     * @example template 
     * ```ts
     * import { WhatsAppAPI, Template } from "whatsapp-api-js";
     *
     * const Whatsapp = new WhatsAppAPI({
     *     token: "YOUR_TOKEN",
     *     appSecret: "YOUR_APP_SECRET"
     * });
     * 
     * const template = new Template(
     *     "template_name",
     *     "en",
     *     new BodyComponent(
     *          new BodyParameter("Hello World!"),
     *     )
     * )
     *
     * Whatsapp.createTemplate(
     *     template
     * ).then(console.log);
     * ```
     * 
     * @param template - The template to create
     */
    createTemplate(
        template: Template
    ): Promise<undefined>
}
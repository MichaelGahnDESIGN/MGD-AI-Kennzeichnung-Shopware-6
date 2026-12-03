(()=>{var Ee=`<sw-media-collapse v-if="images.length || busy" :title="$t('mgd-ai-image-labels.bulk.title')" :expand-on-loading="true">
    <template #content>
        <div class="mgd-ai-media-bulk">
            <p>{{ $t('mgd-ai-image-labels.bulk.selection', { count: images.length }) }}</p>
            <p>{{ $t('mgd-ai-image-labels.bulk.help') }}</p>
            <fieldset :disabled="busy || !allowed">
                <legend class="mgd-ai-media-bulk__legend">{{ $t('mgd-ai-image-labels.bulk.title') }}</legend>
                <label v-for="field in fields" :key="field">
                    <span>{{ $t('mgd-ai-image-labels.bulk.' + field) }}</span>
                    <select v-model="values[field]">
                        <option value="">{{ $t('mgd-ai-image-labels.bulk.unchanged') }}</option>
                        <option v-for="value in options[field]" :key="value" :value="value">{{ label(field, value) }}</option>
                    </select>
                </label>
                <button type="button" :disabled="busy || !allowed || !changed || !images.length" @click="apply">
                    {{ $t('mgd-ai-image-labels.bulk.apply', { count: images.length }) }}
                </button>
            </fieldset>
            <p v-if="!allowed">{{ $t('mgd-ai-image-labels.bulk.permission') }}</p>
            <p role="status" aria-live="polite">{{ progress || outcome }}</p>
        </div>
    </template>
</sw-media-collapse>
`;var U={status:["none","generated","partially-generated","modified","deepfake"],position:["top-left","top-right","bottom-left","bottom-right"],theme:["auto","light","dark"]};function j(n){return[...new Map(n.filter(a=>a.getEntityName?.()==="media"&&a.mediaType?.name==="IMAGE").map(a=>[a.id,a])).values()]}function ie(n){let a={};for(let[g,m]of Object.entries(U)){let u=n[g];if(!(u===""||u===void 0)){if(!m.includes(u))throw new Error("Invalid label value");a[`mgd_ai_${g}`]=u}}return a}async function Ce({items:n,values:a,repository:g,context:m,canEdit:u,onProgress:G=()=>{}}){if(!u())throw new Error("Missing media permission");let O=ie(a);if(!Object.keys(O).length)throw new Error("Empty label change");let M=j(n),B={...m},C={saved:[],failed:[]};for(let T of M){try{if(!u())throw new Error("Missing media permission");let z=await g.get(T.id,B);if(!j([z]).length)throw new Error("Image no longer available");z.customFields={...z.customFields??{},...O},await g.save(z,B),C.saved.push(T.id)}catch{C.failed.push(T.id)}G(C.saved.length+C.failed.length,M.length)}return C}Shopware.Component.register("mgd-ai-media-bulk",{template:Ee,inject:["repositoryFactory","acl"],props:{items:{type:Array,required:!0}},data(){return{values:{status:"",position:"",theme:""},busy:!1,progress:"",outcome:""}},computed:{images(){return j(this.items)},allowed(){return this.acl.can("media.editor")},changed(){return Object.keys(ie(this.values)).length>0},fields(){return Object.keys(U)},options(){return U},selectionKey(){return this.images.map(n=>n.id).sort().join(",")}},watch:{selectionKey(){this.busy||(this.outcome="",this.values={status:"",position:"",theme:""})}},methods:{label(n,a){let g=a.replace(/-([a-z])/g,(m,u)=>u.toUpperCase());return this.$t(`mgd-ai-image-labels.preview.${n}.${g}`)},async apply(){if(!(this.busy||!this.allowed||!this.changed||!this.images.length)){this.busy=!0,this.outcome="",this.progress="";try{let n=await Ce({items:this.items,values:this.values,repository:this.repositoryFactory.create("media"),context:Shopware.Context.api,canEdit:()=>this.acl.can("media.editor"),onProgress:(a,g)=>{this.progress=`${a} / ${g}`}});this.outcome=this.$t("mgd-ai-image-labels.bulk.result",{saved:n.saved.length,failed:n.failed.length}),this.values={status:"",position:"",theme:""}}catch{this.outcome=this.$t("mgd-ai-image-labels.bulk.error")}finally{this.busy=!1,this.progress=""}}}}});var Te=`{% block sw_media_quickinfo_multiple_file_names %}
    <mgd-ai-media-bulk v-if="editable" :items="items" />
    {% parent %}
{% endblock %}
`;Shopware.Component.override("sw-media-quickinfo-multiple",{template:Te});var ze={"mgd-ai-image-labels":{preview:{title:"Vorschau der KI-Bildkennzeichnung",helpText:"Die Vorschau wird nur lokal aktualisiert. Speichern Sie \xC4nderungen mit der vorhandenen Shopware-Speicheraktion der Custom Fields.",imageAlt:"Lokale Vorschau des ausgew\xE4hlten Bildmediums",missingImage:"F\xFCr dieses Bild ist noch keine lokale Vorschau verf\xFCgbar.",announcement:"Vorschau: Status {status}, Position {position}, Darstellung {theme}.",status:{none:"KEINE SICHTBARE KENNZEICHNUNG",generated:"KI-GENERIERT",partiallyGenerated:"TEILWEISE KI-GENERIERT",modified:"MIT KI BEARBEITET",deepfake:"KI-DEEPFAKE"},position:{topLeft:"oben links",topRight:"oben rechts",bottomLeft:"unten links",bottomRight:"unten rechts"},theme:{auto:"automatisch",light:"hell",dark:"dunkel"}},philosophy:{label:"Unsere Haltung zu KI-Bildern",preview:"Transparente Informationen zur Erstellung und Bearbeitung von Bildern.",contentLabel:"Inhalt",defaultContent:"<h2>Unser Umgang mit KI-Bildern</h2><p>Wir kennzeichnen Bilder transparent, wenn sie vollst\xE4ndig oder teilweise mit k\xFCnstlicher Intelligenz erstellt oder bearbeitet wurden.</p><p>So k\xF6nnen Sie Inhalte bewusst einordnen. Die Kennzeichnung ver\xE4ndert weder Produktinformationen noch Ihre Privatsph\xE4re.</p>"},settings:{title:"MGD KI-Bildkennzeichnung",description:"Erstellen Sie einmalig ein unverkn\xFCpftes Erlebniswelten-Layout mit Ihrer zweisprachigen AI-Philosophie.",cardTitle:"AI-Philosophie als Erlebniswelt",noPublishNotice:"Die Aktion ver\xF6ffentlicht oder verkn\xFCpft nichts. Pr\xFCfen, bearbeiten und ver\xF6ffentlichen Sie das Layout anschlie\xDFend bewusst in den Erlebniswelten.",action:"Erlebniswelt vorbereiten",missingPermission:"F\xFCr diese Aktion fehlen Rechte f\xFCr Systemkonfiguration, CMS-Seiten, Sektionen, Bl\xF6cke oder Elemente.",successCreated:"Die Erlebniswelt wurde sicher vorbereitet.",successExisting:"Die bereits vorhandene plugin-eigene Erlebniswelt wurde gefunden.",error:"Die Erlebniswelt konnte nicht vorbereitet werden. Bitte pr\xFCfen Sie Berechtigung und Systemprotokoll.",openEditor:"In Erlebniswelten \xF6ffnen"},cms:{background:{label:"Gekennzeichnetes Hintergrundbild",preview:"Lokales Hintergrundbild mit KI-Kennzeichnung",contentPlaceholder:"Inhalte des Erlebniswelten-Blocks",fields:{media:"Bildmedium",minHeight:"Mindesth\xF6he",horizontalPosition:"Horizontale Bildposition",verticalPosition:"Vertikale Bildposition",decorative:"Bild ist rein dekorativ",fallbackColor:"Sichere Hintergrundfarbe",altText:"Alternativtext",altTextHelp:"Beschreiben Sie knapp den Inhalt oder Zweck des Bildes. Lassen Sie das Feld nur bei ausdr\xFCcklich dekorativen Bildern leer."},validation:{imageOnly:"Bitte w\xE4hlen Sie ausschlie\xDFlich ein Bildmedium. Dokumente, Videos und andere Dateien sind nicht zul\xE4ssig.",missingAltText:"F\xFCr ein nicht dekoratives Bild fehlt ein Alternativtext. Ohne Beschreibung k\xF6nnen blinde Nutzer den Bildinhalt nicht erfassen."},options:{minHeight:{"240":"Kompakt (240 px)","320":"Standard (320 px)","480":"Gro\xDF (480 px)","640":"Sehr gro\xDF (640 px)"},horizontalPosition:{left:"Links",center:"Mitte",right:"Rechts"},verticalPosition:{top:"Oben",center:"Mitte",bottom:"Unten"},fallbackColor:{"neutral-light":"Neutral hell","neutral-dark":"Neutral dunkel",brand:"Blau"}}}},bulk:{title:"KI-Kennzeichnung",selection:"{count} Bilder ausgew\xE4hlt",help:"Nur ausgew\xE4hlte Bilder werden ge\xE4ndert. Ordner und andere Dateien bleiben unver\xE4ndert. Die \xC4nderungen gelten f\xFCr die oben gew\xE4hlte Sprache.",status:"Kennzeichnung",position:"Position",theme:"Darstellung",unchanged:"Unver\xE4ndert lassen",apply:"Auf {count} Bilder anwenden",permission:"Zum \xC4ndern ist das Recht \u201EMedien bearbeiten\u201C erforderlich.",result:"{saved} Bilder gespeichert, {failed} fehlgeschlagen. Bei Fehlern die betroffenen Bilder pr\xFCfen und erneut ausw\xE4hlen.",error:"Die \xC4nderungen konnten nicht gespeichert werden. Bitte Berechtigungen und Verbindung pr\xFCfen."}}};var Ie={"mgd-ai-image-labels":{preview:{title:"AI image label preview",helpText:"The preview updates locally only. Save changes with the existing Shopware custom-field save action.",imageAlt:"Local preview of the selected image medium",missingImage:"No local preview is available for this image yet.",announcement:"Preview: status {status}, position {position}, appearance {theme}.",status:{none:"NO VISIBLE LABEL",generated:"AI GENERATED",partiallyGenerated:"AI PARTIALLY GENERATED",modified:"AI MODIFIED",deepfake:"AI DEEPFAKE"},position:{topLeft:"top left",topRight:"top right",bottomLeft:"bottom left",bottomRight:"bottom right"},theme:{auto:"automatic",light:"light",dark:"dark"}},philosophy:{label:"Our approach to AI imagery",preview:"Transparent information about how images are created and edited.",contentLabel:"Content",defaultContent:"<h2>Our approach to AI imagery</h2><p>We label images transparently when they were created or edited wholly or partly with artificial intelligence.</p><p>This helps you assess content consciously. The label changes neither product information nor your privacy.</p>"},settings:{title:"MGD AI Image Labels",description:"Create an unassigned Shopping Experiences layout containing your bilingual AI philosophy once.",cardTitle:"AI philosophy Shopping Experience",noPublishNotice:"This action publishes or assigns nothing. Review, edit and publish the layout consciously in Shopping Experiences afterwards.",action:"Prepare Shopping Experience",missingPermission:"This action requires permissions for system configuration, CMS pages, sections, blocks and elements.",successCreated:"The Shopping Experience was prepared safely.",successExisting:"The existing plugin-owned Shopping Experience was found.",error:"The Shopping Experience could not be prepared. Please check your permission and the system log.",openEditor:"Open in Shopping Experiences"},cms:{background:{label:"Labeled background image",preview:"Local background image with AI label",contentPlaceholder:"Shopping Experiences block content",fields:{media:"Image medium",minHeight:"Minimum height",horizontalPosition:"Horizontal image position",verticalPosition:"Vertical image position",decorative:"Image is purely decorative",fallbackColor:"Safe background colour",altText:"Alternative text",altTextHelp:"Briefly describe the image content or purpose. Leave this field empty only for explicitly decorative images."},validation:{imageOnly:"Please select an image medium only. Documents, videos and other files are not permitted.",missingAltText:"A non-decorative image is missing alternative text. Without a description, blind users cannot understand the image content."},options:{minHeight:{"240":"Compact (240 px)","320":"Standard (320 px)","480":"Large (480 px)","640":"Extra large (640 px)"},horizontalPosition:{left:"Left",center:"Centre",right:"Right"},verticalPosition:{top:"Top",center:"Centre",bottom:"Bottom"},fallbackColor:{"neutral-light":"Neutral light","neutral-dark":"Neutral dark",brand:"Blue"}}}},bulk:{title:"AI labels",selection:"{count} images selected",help:"Only selected images are changed. Folders and other files remain unchanged. Changes apply to the language selected above.",status:"Label",position:"Position",theme:"Appearance",unchanged:"Leave unchanged",apply:"Apply to {count} images",permission:"The media editing permission is required.",result:"{saved} images saved, {failed} failed. If errors occur, check the affected images and select them again.",error:"Changes could not be saved. Please check permissions and connection."}}};var Le=`{% block mgd_ai_media_preview %}
<section
    class="mgd-ai-media-preview"
    :aria-label="$t('mgd-ai-image-labels.preview.title')"
>
    <h3 class="mgd-ai-media-preview__title">
        {{ $t('mgd-ai-image-labels.preview.title') }}
    </h3>

    <p class="mgd-ai-media-preview__help">
        {{ $t('mgd-ai-image-labels.preview.helpText') }}
    </p>

    <div
        v-if="item.url"
        class="mgd-ai-media-preview__canvas"
    >
        <img
            class="mgd-ai-media-preview__image"
            :src="item.url"
            :alt="$t('mgd-ai-image-labels.preview.imageAlt')"
        >

        <span
            v-if="previewState.visible"
            class="mgd-ai-media-preview__badge"
            :class="[
                previewPresentation.positionClass,
                previewPresentation.themeClass,
            ]"
            role="note"
        >
            {{ $t(previewPresentation.labelSnippet) }}
        </span>
    </div>

    <p
        v-else
        class="mgd-ai-media-preview__missing-image"
    >
        {{ $t('mgd-ai-image-labels.preview.missingImage') }}
    </p>

    <p
        class="mgd-ai-media-preview__status"
        aria-live="polite"
        aria-atomic="true"
    >
        {{ $t('mgd-ai-image-labels.preview.announcement', {
            status: $t(previewPresentation.labelSnippet),
            position: $t(previewPresentation.positionSnippet),
            theme: $t(previewPresentation.themeSnippet),
        }) }}
    </p>
</section>
{% endblock %}
`;var ft=Object.freeze(["none","generated","partially-generated","modified","deepfake"]),bt=Object.freeze(["top-left","top-right","bottom-left","bottom-right"]),kt=Object.freeze(["auto","light","dark"]),vt=Object.freeze({"top-left":"is--top-left","top-right":"is--top-right","bottom-left":"is--bottom-left","bottom-right":"is--bottom-right"}),xt=Object.freeze({auto:"is--auto",light:"is--light",dark:"is--dark"}),_t=Object.freeze({none:"mgd-ai-image-labels.preview.status.none",generated:"mgd-ai-image-labels.preview.status.generated","partially-generated":"mgd-ai-image-labels.preview.status.partiallyGenerated",modified:"mgd-ai-image-labels.preview.status.modified",deepfake:"mgd-ai-image-labels.preview.status.deepfake"}),wt=Object.freeze({"top-left":"mgd-ai-image-labels.preview.position.topLeft","top-right":"mgd-ai-image-labels.preview.position.topRight","bottom-left":"mgd-ai-image-labels.preview.position.bottomLeft","bottom-right":"mgd-ai-image-labels.preview.position.bottomRight"}),yt=Object.freeze({auto:"mgd-ai-image-labels.preview.theme.auto",light:"mgd-ai-image-labels.preview.theme.light",dark:"mgd-ai-image-labels.preview.theme.dark"});function ae(n={}){let a=typeof n=="object"&&n!==null?n:{},g=ft.includes(a.status)?a.status:"none",m=bt.includes(a.position)?a.position:"bottom-right",u=kt.includes(a.theme)?a.theme:"auto";return{status:g,position:m,theme:u,visible:g!=="none"}}function Ae(n={}){let a=ae(n);return{positionClass:vt[a.position],themeClass:xt[a.theme],labelSnippet:_t[a.status],positionSnippet:wt[a.position],themeSnippet:yt[a.theme]}}Shopware.Component.register("mgd-ai-media-preview",{template:Le,props:{item:{type:Object,required:!0}},computed:{previewInput(){let n=this.item.customFields??{};return{status:n.mgd_ai_status,position:n.mgd_ai_position,theme:n.mgd_ai_theme}},previewState(){return ae(this.previewInput)},previewPresentation(){return Ae(this.previewState)}}});var Pe=`{% block sw_media_quickinfo_custom_field_sets %}
    {% parent %}

    <mgd-ai-media-preview
        v-if="item.mediaType && item.mediaType.name === 'IMAGE'"
        :item="item"
    />
{% endblock %}
`;Shopware.Component.override("sw-media-quickinfo",{template:Pe});var De=`<div class="mgd-ai-background-image" :class="presentationClasses">
    <img v-if="mediaSource" class="mgd-ai-background-image__media" :src="mediaSource" alt="">
    <div class="mgd-ai-background-image__content">
        {{ $tc('mgd-ai-image-labels.cms.background.contentPlaceholder') }}
    </div>
</div>
`;var E=Object.freeze({minHeight:Object.freeze(["240px","320px","480px","640px"]),horizontalPosition:Object.freeze(["left","center","right"]),verticalPosition:Object.freeze(["top","center","bottom"]),fallbackColor:Object.freeze(["neutral-light","neutral-dark","brand"])}),R=Object.freeze({minHeight:"320px",horizontalPosition:"center",verticalPosition:"center",fallbackColor:"neutral-light",decorative:!1,altText:""});function oe(n){return n===!0}function N(n){return typeof n!="string"?"":[...n.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/giu,"").replace(/<[^>]*>/gu,"").replace(/[\u0000-\u001F\u007F]+/gu," ").trim()].slice(0,512).join("")}function Oe(n,a){let g=typeof a?.translated=="object"&&a.translated!==null?a.translated:{};for(let m of[n,g.alt,g.title]){let u=N(m);if(u!=="")return u}return""}function re(n){if(typeof n!="object"||n===null||typeof n.mimeType!="string"||!n.mimeType.startsWith("image/"))return!1;let a=n.mediaType;return typeof a=="object"&&a!==null&&typeof a.name=="string"&&a.name==="IMAGE"}function F(n,a,g){return typeof n=="string"&&a.includes(n)?n:g}function L(n={}){let a=typeof n=="object"&&n!==null?n:{};return{minHeight:F(a.minHeight,E.minHeight,R.minHeight),horizontalPosition:F(a.horizontalPosition,E.horizontalPosition,R.horizontalPosition),verticalPosition:F(a.verticalPosition,E.verticalPosition,R.verticalPosition),fallbackColor:F(a.fallbackColor,E.fallbackColor,R.fallbackColor),decorative:oe(a.decorative),altText:N(a.altText)}}var{Mixin:Ct}=Shopware,Me={template:De,mixins:[Ct.getByName("cms-element")],computed:{presentation(){return L({minHeight:this.element?.config?.minHeight?.value,horizontalPosition:this.element?.config?.horizontalPosition?.value,verticalPosition:this.element?.config?.verticalPosition?.value,fallbackColor:this.element?.config?.fallbackColor?.value,decorative:this.element?.config?.decorative?.value,altText:this.element?.config?.altText?.value})},presentationClasses(){return[`mgd-ai-background-image--height-${this.presentation.minHeight.replace("px","")}`,`mgd-ai-background-image--horizontal-${this.presentation.horizontalPosition}`,`mgd-ai-background-image--vertical-${this.presentation.verticalPosition}`,`mgd-ai-background-image--fallback-${this.presentation.fallbackColor}`]},mediaSource(){return this.element?.data?.media?.url??null}},created(){this.initElementConfig("mgd-ai-background-image"),this.initElementData("mgd-ai-background-image")}};var Be=`<div class="sw-cms-el-config-mgd-ai-background-image">
    <sw-media-upload-v2
        variant="regular"
        :upload-tag="uploadTag"
        :source="previewSource"
        :allow-multi-select="false"
        file-accept="image/*"
        :caption="$tc('mgd-ai-image-labels.cms.background.fields.media')"
        @media-upload-sidebar-open="mediaModalIsOpen = true"
        @media-upload-remove-image="onImageRemove"
    />
    <sw-upload-listener :upload-tag="uploadTag" auto-upload @media-upload-finish="onImageUpload" />
    <sw-media-modal-v2
        v-if="mediaModalIsOpen"
        :allow-multi-select="false"
        file-accept="image/*"
        @media-modal-selection-change="onSelectionChanges"
        @modal-close="mediaModalIsOpen = false"
    />

    <mt-banner v-if="selectionError" variant="error">
        {{ $tc('mgd-ai-image-labels.cms.background.validation.imageOnly') }}
    </mt-banner>

    <mt-select v-model:model-value="element.config.minHeight.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.minHeight')" :options="minHeightOptions" @update:model-value="emitUpdate" />
    <mt-select v-model:model-value="element.config.horizontalPosition.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.horizontalPosition')" :options="horizontalOptions" @update:model-value="emitUpdate" />
    <mt-select v-model:model-value="element.config.verticalPosition.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.verticalPosition')" :options="verticalOptions" @update:model-value="emitUpdate" />
    <mt-select v-model:model-value="element.config.fallbackColor.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.fallbackColor')" :options="fallbackOptions" @update:model-value="emitUpdate" />
    <mt-switch :checked="element.config.decorative.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.decorative')" @change="onChangeDecorative" />
    <mt-text-field
        v-model:model-value="element.config.altText.value"
        :label="$tc('mgd-ai-image-labels.cms.background.fields.altText')"
        :help-text="$tc('mgd-ai-image-labels.cms.background.fields.altTextHelp')"
        :disabled="element.config.decorative.value === true"
        @update:model-value="onChangeAltText"
    />
    <mt-banner v-if="missingAltText" variant="warning">
        {{ $tc('mgd-ai-image-labels.cms.background.validation.missingAltText') }}
    </mt-banner>
</div>
`;var{Mixin:zt}=Shopware,$e={template:Be,compatConfig:Shopware.compatConfig,inject:["repositoryFactory"],emits:["element-update"],mixins:[zt.getByName("cms-element")],data(){return{mediaModalIsOpen:!1,selectionError:!1}},computed:{mediaRepository(){return this.repositoryFactory.create("media")},uploadTag(){return`mgd-ai-background-image-${this.element.id}`},previewSource(){return this.element?.data?.media??this.element?.config?.media?.value??null},minHeightOptions(){return this.options("minHeight",E.minHeight)},horizontalOptions(){return this.options("horizontalPosition",E.horizontalPosition)},verticalOptions(){return this.options("verticalPosition",E.verticalPosition)},fallbackOptions(){return this.options("fallbackColor",E.fallbackColor)},missingAltText(){return this.element?.config?.decorative?.value!==!0&&Oe(this.element?.config?.altText?.value,this.element?.data?.media)===""}},created(){this.initElementConfig("mgd-ai-background-image"),this.normalizeElementConfig()},methods:{options(n,a){return a.map(g=>({value:g,label:this.$tc(`mgd-ai-image-labels.cms.background.options.${n}.${g.replace("px","")}`)}))},normalizeElementConfig(){let n=L({minHeight:this.element.config.minHeight.value,horizontalPosition:this.element.config.horizontalPosition.value,verticalPosition:this.element.config.verticalPosition.value,fallbackColor:this.element.config.fallbackColor.value,decorative:this.element.config.decorative.value,altText:this.element.config.altText.value});for(let[a,g]of Object.entries(n))this.element.config[a].value=g},emitUpdate(){this.normalizeElementConfig(),this.$emit("element-update",this.element)},async onImageUpload({targetId:n}){let a=await this.mediaRepository.get(n,Shopware.Context.api);if(!re(a)){this.rejectMedia();return}this.setMedia(a)},onSelectionChanges(n){let a=Array.isArray(n)?n[0]:null;if(!a?.id||!re(a)){this.rejectMedia();return}this.setMedia(a)},setMedia(n){this.element.config.media.value=n.id,this.element.config.media.source="static",this.updateElementData(n),this.selectionError=!1,this.mediaModalIsOpen=!1,this.emitUpdate()},onImageRemove(){this.element.config.media.value=null,this.updateElementData(),this.selectionError=!1,this.emitUpdate()},rejectMedia(){this.selectionError=!0},onChangeDecorative(n){this.element.config.decorative.value=oe(n),this.emitUpdate()},onChangeAltText(n){this.element.config.altText.value=N(n),this.emitUpdate()},updateElementData(n=null){let a=n===null?null:n.id;if(!this.element.data){this.isCompatEnabled("INSTANCE_SET")?this.$set(this.element,"data",{mediaId:a,media:n}):this.element.data={mediaId:a,media:n};return}this.isCompatEnabled("INSTANCE_SET")?(this.$set(this.element.data,"mediaId",a),this.$set(this.element.data,"media",n)):(this.element.data.mediaId=a,this.element.data.media=n)}}};var je=`<div class="mgd-ai-background-image-preview" :class="previewClass">
    <span>{{ $tc('mgd-ai-image-labels.cms.background.preview') }}</span>
</div>
`;var Ue={template:je,computed:{previewClass(){return`mgd-ai-background-image--height-${L().minHeight.replace("px","")}`}}};Shopware.Component.register("sw-cms-el-mgd-ai-background-image",Me);Shopware.Component.register("sw-cms-el-config-mgd-ai-background-image",$e);Shopware.Component.register("sw-cms-el-preview-mgd-ai-background-image",Ue);Shopware.Service("cmsService").registerCmsElement({name:"mgd-ai-background-image",label:"mgd-ai-image-labels.cms.background.label",component:"sw-cms-el-mgd-ai-background-image",configComponent:"sw-cms-el-config-mgd-ai-background-image",previewComponent:"sw-cms-el-preview-mgd-ai-background-image",defaultConfig:{media:{source:"static",value:null,required:!0},minHeight:{source:"static",value:"320px"},horizontalPosition:{source:"static",value:"center"},verticalPosition:{source:"static",value:"center"},decorative:{source:"static",value:!1},fallbackColor:{source:"static",value:"neutral-light"},altText:{source:"static",value:""}}});var Re=`{% block sw_cms_element_mgd_ai_philosophy %}
<section class="mgd-ai-philosophy-admin">
    <h3>{{ $tc('mgd-ai-image-labels.philosophy.label') }}</h3>
    <p>{{ plainContent || $tc('mgd-ai-image-labels.philosophy.preview') }}</p>
</section>
{% endblock %}
`;var Fe=Object.freeze({"de-DE":"<h2>Unser Umgang mit KI-Bildern</h2><p>Wir kennzeichnen Bilder transparent, wenn sie vollst\xE4ndig oder teilweise mit k\xFCnstlicher Intelligenz erstellt oder bearbeitet wurden.</p><p>So k\xF6nnen Sie Inhalte bewusst einordnen. Die Kennzeichnung ver\xE4ndert weder Produktinformationen noch Ihre Privatsph\xE4re.</p>","en-GB":"<h2>Our approach to AI imagery</h2><p>We label images transparently when they were created or edited wholly or partly with artificial intelligence.</p><p>This helps you assess content consciously. The label changes neither product information nor your privacy.</p>"});function le(n){try{let a=n()?.api?.languageId;return typeof a=="string"&&a.trim()!==""?a.trim():null}catch{return null}}function At(n){try{let a=n?.Store,g=a?.get;if(typeof g!="function")return null;let m=a.list;if(typeof m=="function"){let u=m.call(a);if(!Array.isArray(u)||!u.includes("context"))return null}return le(()=>g.call(a,"context"))}catch{return null}}function Pt(n=globalThis.Shopware){return At(n)??le(()=>n?.State?.get?.("context"))??le(()=>n?.Context)??null}function Dt(n){return typeof n?.locale?.code=="string"&&n.locale.code.trim()!==""?n.locale.code:"en-GB"}function Ot(n){let a=0;return{async load(g){let m=++a,u=null;try{u=typeof g=="string"&&g!==""?await n(g):null}catch{u=null}return m===a?Dt(u):null},cancel(){++a}}}var H={inject:["repositoryFactory"],data(){return{contentLocale:"en-GB",contentLanguageLocaleLoader:null}},computed:{contentLanguageId(){return Pt(Shopware)},languageRepository(){return this.repositoryFactory.create("language")}},watch:{contentLanguageId(n){this.refreshContentLocale(n)}},created(){this.contentLanguageLocaleLoader=Ot(async n=>{let a=new Shopware.Data.Criteria(1,1);return a.addAssociation("locale"),this.languageRepository.get(n,Shopware.Context.api,a)}),this.refreshContentLocale(this.contentLanguageId)},beforeDestroy(){this.contentLanguageLocaleLoader?.cancel()},beforeUnmount(){this.contentLanguageLocaleLoader?.cancel()},methods:{async refreshContentLocale(n){let a=await this.contentLanguageLocaleLoader.load(n);a!==null&&(this.contentLocale=a)}}};function K(n,a){return typeof n=="string"&&n.trim()!==""?n:typeof a=="string"&&/^de(?:[-_]|$)/i.test(a.trim())?Fe["de-DE"]:Fe["en-GB"]}var{Mixin:Mt}=Shopware,Ne={template:Re,mixins:[Mt.getByName("cms-element"),H],computed:{plainContent(){return K(this.element?.config?.content?.value,this.contentLocale).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()}},created(){this.initElementConfig("mgd-ai-philosophy")}};var He=`{% block sw_cms_element_config_mgd_ai_philosophy %}
<sw-cms-mapping-field
    v-model:config="element.config.content"
    :label="$tc('mgd-ai-image-labels.philosophy.contentLabel')"
    value-types="string"
>
    <sw-text-editor
        :value="resolvedContent"
        :allow-inline-data-mapping="true"
        :sanitize-info-warn="true"
        sanitize-input
        enable-transparent-background
        @update:value="onInput"
    />
</sw-cms-mapping-field>
{% endblock %}
`;var{Mixin:$t}=Shopware,Ke={template:He,compatConfig:Shopware.compatConfig,emits:["element-update"],mixins:[$t.getByName("cms-element"),H],computed:{resolvedContent(){return K(this.element?.config?.content?.value,this.contentLocale)}},created(){this.initElementConfig("mgd-ai-philosophy")},methods:{onInput(n){this.element.config.content.value=typeof n=="string"?n:"",this.$emit("element-update",this.element)}}};var Ge=`{% block sw_cms_element_preview_mgd_ai_philosophy %}
<div class="sw-cms-el-preview-mgd-ai-philosophy">
    <strong>{{ $tc('mgd-ai-image-labels.philosophy.label') }}</strong>
    <p>{{ $tc('mgd-ai-image-labels.philosophy.preview') }}</p>
</div>
{% endblock %}
`;var We={template:Ge};Shopware.Component.register("sw-cms-el-mgd-ai-philosophy",Ne);Shopware.Component.register("sw-cms-el-config-mgd-ai-philosophy",Ke);Shopware.Component.register("sw-cms-el-preview-mgd-ai-philosophy",We);Shopware.Service("cmsService").registerCmsElement({name:"mgd-ai-philosophy",label:"mgd-ai-image-labels.philosophy.label",component:"sw-cms-el-mgd-ai-philosophy",configComponent:"sw-cms-el-config-mgd-ai-philosophy",previewComponent:"sw-cms-el-preview-mgd-ai-philosophy",defaultConfig:{content:{source:"static",value:null}}});var qe=`{% block mgd_ai_settings_index %}
<sw-page class="mgd-ai-settings-index">
    <template #smart-bar-header>
        <h2>{{ $tc('mgd-ai-image-labels.settings.title') }}</h2>
    </template>

    <template #content>
        <sw-card-view>
            <sw-card :title="$tc('mgd-ai-image-labels.settings.cardTitle')">
                <p>{{ $tc('mgd-ai-image-labels.settings.description') }}</p>
                <sw-alert variant="info">{{ $tc('mgd-ai-image-labels.settings.noPublishNotice') }}</sw-alert>
                <sw-button-process
                    v-if="canPrepare"
                    variant="primary"
                    :is-loading="isLoading"
                    :disabled="isLoading"
                    @click="preparePage"
                >
                    {{ $tc('mgd-ai-image-labels.settings.action') }}
                </sw-button-process>
                <sw-alert v-else variant="warning">{{ $tc('mgd-ai-image-labels.settings.missingPermission') }}</sw-alert>
                <router-link v-if="cmsPageRoute" :to="cmsPageRoute">
                    {{ $tc('mgd-ai-image-labels.settings.openEditor') }}
                </router-link>
            </sw-card>
        </sw-card-view>
    </template>
</sw-page>
{% endblock %}
`;var Rt="/_action/mgd-ai-image-labels/philosophy-page",se="Authentifizierter Administrationszugriff ist nicht verf\xFCgbar.",Ft="Die Philosophie-Seite konnte nicht vorbereitet werden.";async function Ve(n,a){if(typeof n?.post!="function"||typeof a?.getBasicHeaders!="function")throw new TypeError(se);let g;try{g=a.getBasicHeaders()}catch{throw new TypeError(se)}if(g===null||typeof g!="object"||Array.isArray(g))throw new TypeError(se);try{return await n.post(Rt,{},{headers:g})}catch{throw new Error(Ft)}}var{Mixin:Nt}=Shopware,Ht=/^[0-9a-f]{32}$/i;Shopware.Component.register("mgd-ai-settings-index",{template:qe,inject:["acl","systemConfigApiService"],mixins:[Nt.getByName("notification")],data(){return{isLoading:!1,cmsPageId:null}},computed:{canPrepare(){return["system_config:update","cms_page:create","cms_section:create","cms_block:create","cms_slot:create"].every(n=>this.acl.can(n))},cmsPageRoute(){return this.cmsPageId?{name:"sw.cms.detail",params:{id:this.cmsPageId}}:null}},methods:{async preparePage(){if(!(!this.canPrepare||this.isLoading)){this.isLoading=!0,this.cmsPageId=null;try{let n=Shopware.Application.getContainer("init").httpClient,a=await Ve(n,this.systemConfigApiService),g=a?.data?.cmsPageId;if(typeof a?.data?.created!="boolean"||typeof g!="string"||!Ht.test(g))throw new TypeError("Unerwartete Antwortstruktur");this.cmsPageId=g,this.createNotificationSuccess({message:this.$tc(a.data.created?"mgd-ai-image-labels.settings.successCreated":"mgd-ai-image-labels.settings.successExisting")})}catch{this.createNotificationError({message:this.$tc("mgd-ai-image-labels.settings.error")})}finally{this.isLoading=!1}}}}});Shopware.Module.register("mgd-ai-settings",{type:"plugin",name:"MGD AI Image Labels",title:"mgd-ai-image-labels.settings.title",description:"mgd-ai-image-labels.settings.description",color:"#0870ff",icon:"regular-sparkles",routes:{index:{component:"mgd-ai-settings-index",path:"index",meta:{parentPath:"sw.settings.index",privilege:"system_config:update"}}},settingsItem:{group:"plugins",to:"mgd.ai.settings.index",icon:"regular-sparkles",privilege:"system_config:update"}});(function(n){"use strict";var a="mgd-ai-kennzeichnung-shopware",g="mgd-kit-"+a,m="/_action/mgd-kit/"+a,u=g+"-style",G=["https://theme.michael-gahn.de/","https://github.com/MichaelGahnDESIGN/"],O=["system.plugin_maintain","system.plugin_upload"],M=/^[a-f0-9]{32}\.webp$/,B=/^data:image\/webp;base64,[A-Za-z0-9+\/]+={0,2}$/,C=/^#[0-9a-fA-F]{6}$/,T=`/* Weitere Plugins JTL + Shopware - Kopie aus Platform/WordPress/assets/kit-catalog.css, gleiche Klassen  */
/* hell, keine fremden Schriften/Bilder. Shopware kriegt die Datei beim Bauen in mgd-kit.js reinkopiert */
.mgd-kit-catalog {
  --ink: #172d2a;
  --muted: #4d5d59;
  --line: #d9e1dc;
  --paper: #f5f6f2;
  --accent: #b51f2a;
  --focus: #a51d29;
  container-type: inline-size;
  color: var(--ink);
  max-width: 1500px;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.mgd-kit-catalog *,
.mgd-kit-catalog *::before,
.mgd-kit-catalog *::after {
  box-sizing: border-box;
}
.mgd-kit-catalog [hidden] {
  display: none !important;
}
/* nur f\xFCr Screenreader, gibts in JTL/Shopware nicht wie in WP */
.mgd-kit-catalog .mgd-kit-catalog__sr {
  position: absolute !important;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__stale {
  color: var(--muted);
  font-size: 13px;
}
.mgd-kit-catalog a,
.mgd-kit-catalog button {
  text-decoration: none !important;
}
/* Reset gegen kit-jtl.css (.mgd-kit-jtl button / label / h3) */
.mgd-kit-catalog button,
.mgd-kit-catalog .mgd-kit-catalog__button {
  margin: 0;
  font-family: inherit;
}
.mgd-kit-catalog label {
  min-height: 0;
}
.mgd-kit-catalog h2,
.mgd-kit-catalog h3,
.mgd-kit-catalog h4 {
  font-family: inherit;
}
.mgd-kit-catalog p {
  font-size: inherit;
}
/* Fokus immer sichtbar */
.mgd-kit-catalog a:focus-visible,
.mgd-kit-catalog button:focus-visible,
.mgd-kit-catalog input:focus-visible,
.mgd-kit-catalog select:focus-visible {
  outline: 3px solid var(--focus) !important;
  outline-offset: 3px;
  box-shadow: none !important;
}
/*Hero Kopfbereich */
.mgd-kit-catalog .mgd-kit-catalog__hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;
  background: #172d2a;
  color: #fff;
  border-radius: 20px;
  padding: 32px 40px;
  min-height: 260px;
}
.mgd-kit-catalog__hero-copy {
  position: relative;
  z-index: 1;
  min-width: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  letter-spacing: 0.16em;
  font-size: 11px;
  font-weight: 700;
  color: #d6e4db;
  margin: 0 0 16px;
}
.mgd-kit-catalog__brand {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #c3202d;
  color: #fff;
  border-radius: 5px;
  width: 44px;
  height: 32px;
  letter-spacing: -1px;
  font-size: 16px;
}
.mgd-kit-catalog .mgd-kit-catalog__hero h3 {
  font-size: 38px;
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -1.3px;
  color: #fff;
  margin: 0 0 17px;
  padding: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__hero h3 em {
  font-style: normal;
  color: #e5c58e;
}
.mgd-kit-catalog .mgd-kit-catalog__hero-copy > p:last-child {
  color: #d3ded7;
  margin: 0;
  line-height: 1.6;
  font-size: 14px;
}
.mgd-kit-catalog__hero-art {
  position: relative;
  flex: 0 0 34%;
  height: 215px;
  margin-left: 20px;
}
.mgd-kit-catalog__orbit {
  position: absolute;
  width: 270px;
  height: 270px;
  border: 1px solid #ffffff24;
  border-radius: 50%;
  top: -35px;
  left: 50%;
  transform: translateX(-50%);
}
.mgd-kit-catalog__orbit::after {
  content: "";
  position: absolute;
  inset: 28px;
  border: 1px solid #ffffff15;
  border-radius: 50%;
}
.mgd-kit-catalog__hero-icon {
  position: absolute;
  border-radius: 21px;
  box-shadow: 0 18px 32px #0004;
}
.mgd-kit-catalog__hero-icon--0 { left: 4%; top: 55px; transform: rotate(-13deg); }
.mgd-kit-catalog__hero-icon--1 { left: 37%; top: 20px; transform: rotate(8deg); z-index: 1; }
.mgd-kit-catalog__hero-icon--2 { left: 67%; top: 76px; transform: rotate(17deg); }
.mgd-kit-catalog__art-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
  color: #c7d4cb;
  font-size: 9px;
  letter-spacing: 0.16em;
  font-weight: 600;
}
/* Leiste mit Anzahl */
.mgd-kit-catalog__collection-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 19px 2px 25px;
  gap: 16px;
}
.mgd-kit-catalog .mgd-kit-catalog__collection-bar p {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
.mgd-kit-catalog__collection-bar strong {
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__notice {
  border-left: 4px solid var(--accent);
  background: #fff;
  padding: 14px 18px;
  border-radius: 4px;
  color: var(--ink);
}
/* Suche + Filter */
.mgd-kit-catalog__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  background: #fff;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 12px;
}
.mgd-kit-catalog__search {
  flex: 1 1 260px;
  position: relative;
  min-width: 0;
}
.mgd-kit-catalog__search label {
  position: absolute;
  left: 15px;
  top: 7px;
  font-size: 25px;
  line-height: 1.3;
  color: #566a62;
}
.mgd-kit-catalog .mgd-kit-catalog__search input {
  width: 100%;
  max-width: none;
  height: 46px;
  min-height: 46px;
  border: 1px solid #8a9a93;
  border-radius: 7px;
  background: var(--paper);
  padding: 0 14px 0 44px;
  font-size: 14px;
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__select {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 46px;
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;
}
.mgd-kit-catalog .mgd-kit-catalog__select select {
  border: 1px solid #8a9a93;
  border-radius: 7px;
  height: 46px;
  min-height: 46px;
  max-width: 190px;
  padding-left: 12px;
  font-size: 12px;
  color: var(--ink);
  background-color: #fff;
}
.mgd-kit-catalog__browse-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 22px 0 18px;
}
.mgd-kit-catalog__categories {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.mgd-kit-catalog .mgd-kit-catalog__categories button {
  display: inline-flex;
  align-items: center;
  background: none;
  border: 1px solid transparent;
  border-radius: 6px;
  font-size: 12px;
  min-height: 44px;
  min-width: 44px;
  padding: 8px 12px;
  cursor: pointer;
  color: var(--muted);
  font-weight: 600;
}
.mgd-kit-catalog .mgd-kit-catalog__categories button[aria-pressed="true"] {
  background: var(--ink);
  color: #fff;
}
.mgd-kit-catalog .mgd-kit-catalog__categories button:hover {
  border-color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__count {
  white-space: nowrap;
  font-size: 12px;
  color: var(--muted);
  margin: 0;
}
/* Karten Grid - passt sich der Breite an, 390px ohne Querscrollen */
.mgd-kit-catalog__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 20px;
}
.mgd-kit-catalog__card {
  --mgd-kit-cat-accent: #7c9a88;
  --wash: color-mix(in srgb, var(--mgd-kit-cat-accent) 22%, #fff);
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: #fff;
  border: 1px solid #dce2dc;
  border-radius: 13px;
  overflow: hidden;
  box-shadow: 0 3px 9px #192c2410;
  transition: box-shadow 0.18s, border-color 0.18s;
}
.mgd-kit-catalog__card:hover {
  box-shadow: 0 10px 24px #192c2415;
  border-color: #a3b3a7;
}
/* ohne Bild nur Farbfl\xE4che aus accent */
.mgd-kit-catalog__card-art {
  position: relative;
  background: #e4ece5;
  background: linear-gradient(135deg, var(--wash), color-mix(in srgb, var(--mgd-kit-cat-accent) 45%, #fff));
  height: 149px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.mgd-kit-catalog__card-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
.mgd-kit-catalog__card-icon {
  position: relative;
  z-index: 1;
  border-radius: 17px;
  box-shadow: 0 0 0 4px #ffffffb3, 0 10px 24px #14251e40;
}
/* deckende Schilder, Text bleibt auf jedem Bild lesbar */
.mgd-kit-catalog__category,
.mgd-kit-catalog__version {
  z-index: 2;
  background: #fff;
  border: 1px solid #e5e8e3;
  border-radius: 5px;
  padding: 4px 7px;
  line-height: 1.4;
  color: var(--ink);
}
.mgd-kit-catalog__category {
  position: absolute;
  top: 13px;
  left: 17px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}
.mgd-kit-catalog__version {
  position: absolute;
  bottom: 9px;
  right: 13px;
  font-size: 10px;
}
.mgd-kit-catalog__card-body {
  padding: 21px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.mgd-kit-catalog__card-heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
}
.mgd-kit-catalog .mgd-kit-catalog__card h4 {
  font-size: 20px;
  letter-spacing: -0.45px;
  line-height: 1.25;
  color: var(--ink);
  margin: 0;
}
.mgd-kit-catalog__price {
  color: var(--muted);
  font-size: 11px;
}
.mgd-kit-catalog .mgd-kit-catalog__description {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.65;
  margin: 13px 0 16px;
  min-height: 64px;
}
/* H\xE4kchen Punkte */
.mgd-kit-catalog__features {
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
  font-size: 12px;
}
.mgd-kit-catalog__features li {
  padding-left: 19px;
  position: relative;
  margin: 5px 0;
  line-height: 1.5;
}
.mgd-kit-catalog__features li::before {
  content: "\u2713";
  position: absolute;
  left: 0;
  font-weight: bold;
  color: #2c5a45;
}
.mgd-kit-catalog__card-status {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: var(--muted);
  margin-top: auto;
  margin-bottom: 16px;
}
.mgd-kit-catalog__status {
  font-size: 11px;
  font-weight: 600;
  line-height: 1.5;
  color: #3f5446;
  background: #eef2ee;
  padding: 4px 8px;
  border-radius: 4px;
}
.mgd-kit-catalog__status--installed { background: #e7f1e8; color: #24543a; }
.mgd-kit-catalog__status--update { background: #fff1cb; color: #5e4200; }
.mgd-kit-catalog__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid #e5e9e4;
  padding-top: 15px;
}
.mgd-kit-catalog__actions form {
  margin: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__details {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  font-size: 12px;
  font-weight: 600;
  min-height: 44px;
}
.mgd-kit-catalog .mgd-kit-catalog__details:hover {
  color: var(--accent);
}
/* Basic_BTN Ansehen / Mehr erfahren */
.mgd-kit-catalog .mgd-kit-catalog__button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  min-height: 44px;
  min-width: 44px;
  padding: 9px 15px;
  border: 1px solid var(--ink);
  border-radius: 6px;
  background: var(--ink);
  color: #fff !important;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
  max-width: 100%;
  text-align: center;
}
.mgd-kit-catalog .mgd-kit-catalog__button:hover {
  background: #29473d;
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet {
  color: var(--ink) !important;
  background: #f5f7f3;
  border-color: #b9c6b9;
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet:hover {
  background: #e7ede7;
}
.mgd-kit-catalog .mgd-kit-catalog__button:disabled {
  opacity: 0.65;
  cursor: wait;
}
.mgd-kit-catalog__unavailable {
  font-size: 12px;
  color: var(--muted);
}
/* Leerzustand */
.mgd-kit-catalog__empty {
  text-align: center;
  padding: 60px 20px;
  background: #fff;
  border: 1px dashed #a7b7a8;
  border-radius: 12px;
}
.mgd-kit-catalog__empty > span {
  font-size: 40px;
}
.mgd-kit-catalog .mgd-kit-catalog__empty h4 {
  font-size: 22px;
  color: var(--ink);
  margin: 8px 0;
}
.mgd-kit-catalog .mgd-kit-catalog__empty p {
  color: var(--muted);
}
.mgd-kit-catalog__footer {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  border-top: 1px solid var(--line);
  margin-top: 30px;
  padding: 18px 2px 4px;
  font-size: 12px;
  color: var(--muted);
}
.mgd-kit-catalog .mgd-kit-catalog__footer p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
.mgd-kit-catalog .mgd-kit-catalog__footer p:first-child {
  display: flex;
  flex-direction: column;
}
.mgd-kit-catalog__footer strong {
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__footer p:last-child {
  text-align: right;
}
/* WTF Modal Effekt - Details Dialog */
.mgd-kit-catalog__dialog {
  border: 0;
  border-radius: 16px;
  padding: 30px;
  width: min(560px, calc(100vw - 32px));
  max-height: 85vh;
  overflow: auto;
  color: var(--ink);
  background: #fff;
  box-shadow: 0 30px 100px #0004;
}
.mgd-kit-catalog__dialog::backdrop {
  background: #0d1e23a8;
}
.mgd-kit-catalog__dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mgd-kit-catalog .mgd-kit-catalog__dialog-header p {
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--muted);
}
.mgd-kit-catalog .mgd-kit-catalog__dialog-header button {
  width: 44px;
  height: 44px;
  justify-content: center;
  background: #eef2ed;
  border: 0;
  border-radius: 50%;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__dialog h2 {
  font-size: 28px;
  line-height: 1.2;
  margin: 15px 0;
  color: var(--ink);
}
.mgd-kit-catalog__dialog li {
  margin-bottom: 9px;
}
.mgd-kit-catalog__dialog ul {
  padding-left: 20px;
  list-style: disc;
}
.mgd-kit-catalog__dialog .mgd-kit-catalog__button {
  margin-top: 12px;
}
/* schmal (Container, nicht Fenster - steckt ja im Dashboard) */
@container (max-width: 900px) {
  .mgd-kit-catalog .mgd-kit-catalog__hero { padding: 28px; }
  .mgd-kit-catalog__hero-icon { width: 78px; height: 78px; }
  .mgd-kit-catalog__search { flex-basis: 100%; }
  .mgd-kit-catalog .mgd-kit-catalog__select { flex: 1 1 160px; }
  .mgd-kit-catalog .mgd-kit-catalog__select select { max-width: none; width: 100%; }
}
@container (max-width: 650px) {
  .mgd-kit-catalog .mgd-kit-catalog__hero { padding: 22px; min-height: 0; border-radius: 13px; }
  .mgd-kit-catalog .mgd-kit-catalog__hero h3 { font-size: 28px; letter-spacing: -0.8px; }
  .mgd-kit-catalog__hero-art { display: none; }
  .mgd-kit-catalog .mgd-kit-catalog__eyebrow { font-size: 10px; letter-spacing: 0.08em; }
  .mgd-kit-catalog__collection-bar { align-items: flex-start; flex-direction: column; padding-bottom: 16px; gap: 3px; }
  .mgd-kit-catalog .mgd-kit-catalog__collection-bar p { gap: 10px; }
  .mgd-kit-catalog .mgd-kit-catalog__select { min-width: 100%; }
  .mgd-kit-catalog .mgd-kit-catalog__select select { flex: 1; }
  .mgd-kit-catalog__browse-heading { align-items: flex-start; flex-direction: column; }
  .mgd-kit-catalog__categories { gap: 3px; }
  .mgd-kit-catalog .mgd-kit-catalog__categories button { padding: 8px; }
  .mgd-kit-catalog__card-body { padding: 16px; }
  .mgd-kit-catalog__footer { flex-direction: column; gap: 12px; }
  .mgd-kit-catalog .mgd-kit-catalog__footer p:last-child { text-align: left; }
  .mgd-kit-catalog .mgd-kit-catalog__description { min-height: 0; }
  .mgd-kit-catalog__dialog { padding: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .mgd-kit-catalog__card { transition: none; }
}
/* Kontrast-Modus Windows */
@media (forced-colors: active) {
  .mgd-kit-catalog__card-background { display: none; }
  .mgd-kit-catalog .mgd-kit-catalog__button,
  .mgd-kit-catalog .mgd-kit-catalog__categories button { border: 1px solid ButtonText; }
  .mgd-kit-catalog .mgd-kit-catalog__categories button[aria-pressed="true"] { border: 3px solid Highlight; }
  .mgd-kit-catalog .mgd-kit-catalog__hero,
  .mgd-kit-catalog__card-art,
  .mgd-kit-catalog__card { border: 1px solid CanvasText; }
  .mgd-kit-catalog a:focus-visible,
  .mgd-kit-catalog button:focus-visible,
  .mgd-kit-catalog input:focus-visible,
  .mgd-kit-catalog select:focus-visible { outline-color: Highlight !important; }
}

/* Tag-Chips (mehrere w\xE4hlbar) */
.mgd-kit-catalog__tags{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 14px}
.mgd-kit-catalog__tags-title{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;opacity:.75;margin-right:4px}
.mgd-kit-catalog__tags button{min-height:30px;padding:0 12px;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer;opacity:.85}
.mgd-kit-catalog__tags button[aria-pressed="true"]{background:var(--mgd-kit-cat-accent,#1e2c2c);border-color:var(--mgd-kit-cat-accent,#1e2c2c);color:#fff;opacity:1}
.mgd-kit-catalog__tags button:focus-visible{outline:3px solid #2271b1;outline-offset:2px}
.mgd-kit-catalog__tags .mgd-kit-catalog__tags-reset{border-style:dashed}
`,z={finishMissing:"Die neuen Dateien sind eingespielt. Bitte klicke unter Erweiterungen bei diesem Plugin auf Aktualisieren."},Xe=[".mgd-kit-sw p{margin:0 0 10px;line-height:1.5}",".mgd-kit-sw .mgd-kit-note{padding:12px;border-left:4px solid #b45309;background:#fffbeb;color:#1f2d3d}",".mgd-kit-sw .mgd-kit-error{padding:12px;border-left:4px solid #b91c1c;background:#fef2f2;color:#1f2d3d}",".mgd-kit-sw .mgd-kit-ok{padding:12px;border-left:4px solid #15803d;background:#f0fdf4;color:#1f2d3d}",".mgd-kit-sw ol{margin:0 0 10px 20px}",".mgd-kit-sw .mgd-kit-small{font-size:13px;color:#3d4c5c}",".mgd-kit-sw label{display:block;margin:0 0 6px;font-weight:600}",".mgd-kit-sw input[type=password]{width:100%;max-width:420px;min-height:44px;padding:8px;border:1px solid #6b7c8d;border-radius:4px}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon{display:block;width:94px;height:94px;overflow:hidden}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon>*{display:block;width:100%;height:100%}",".mgd-kit-sw a:focus-visible,.mgd-kit-sw input:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}"].join(""),Ze=['<sw-page class="mgd-kit-sw">',"  <template #smart-bar-header><h2>{{ title }}</h2></template>","  <template #content>","    <sw-card-view>",'      <p v-if="isLoading" role="status">Wird geladen \u2026</p>','      <p v-else-if="loadError" class="mgd-kit-error" role="alert">Die Seite konnte gerade nicht geladen werden. Bitte lade sie neu.</p>',"      <template v-else>",'        <sw-card title="Info">',"          <p>Plugin: {{ status.name }}</p>",'          <p>Version: {{ updates.installed || "unbekannt" }}</p>',"        </sw-card>",'        <sw-card title="Updates">','          <p v-if="!updates.available">Die Update-Pr\xFCfung hat gerade nicht geklappt. Versuche es sp\xE4ter noch einmal.</p>','          <p v-else-if="!updates.newer">Du hast die aktuelle Version.</p>',"          <template v-else>","            <p>Version {{ updates.newest }} ist verf\xFCgbar.</p>",'            <p v-if="updates.changelog" class="mgd-kit-small">{{ updates.changelog }}</p>','            <sw-button v-if="status.canUpdate && !fallback" variant="primary" :disabled="isUpdating" :isLoading="isUpdating" @click="runUpdate">Jetzt aktualisieren</sw-button>','            <p v-if="!status.canUpdate && !fallback" class="mgd-kit-small">Den Knopf \u201EJetzt aktualisieren\u201C sehen nur Admins mit dem Recht, Erweiterungen hochzuladen und zu verwalten.</p>',"          </template>",'          <p v-if="updates.notice" class="mgd-kit-note">{{ updates.notice.text }} <a v-if="isLink(updates.notice.url)" :href="updates.notice.url" target="_blank" rel="noopener noreferrer">Zur aktuellen Version</a></p>',`          <p v-if="message" :class="messageKey === 'finishMissing' ? 'mgd-kit-note' : (messageOk ? 'mgd-kit-ok' : 'mgd-kit-error')" role="status">{{ message }}</p>`,'          <template v-if="fallback || (updates.newer && !status.canUpdate)">',"            <p>So aktualisierst du von Hand:</p>",'            <ol><li v-for="(step, i) in steps" :key="i">{{ step }}</li></ol>','            <p v-if="isLink(downloadLink)"><a :href="downloadLink" target="_blank" rel="noopener noreferrer">ZIP-Datei herunterladen</a></p>',"          </template>","        </sw-card>",'        <sw-card title="Weitere Plugins">','          <div class="mgd-kit-catalog">','            <header class="mgd-kit-catalog__hero"><div class="mgd-kit-catalog__hero-copy"><p class="mgd-kit-catalog__eyebrow"><span class="mgd-kit-catalog__brand">MGD</span> SHOPWARE \xB7 PLUGIN-KOLLEKTION</p>',"              <h3>Mehr aus deinem<br><em>Shop machen.</em></h3><p>Durchdachte Erweiterungen von Michael Gahn DESIGN.<br>Entdecke die passenden Werkzeuge f\xFCr dein Shopware.</p></div>",'              <div class="mgd-kit-catalog__hero-art" aria-hidden="true"><span class="mgd-kit-catalog__orbit"></span>',`                <span v-for="(item, i) in heroItems" :key="item.slug" :class="'mgd-kit-catalog__hero-icon mgd-kit-catalog__hero-icon--' + i"><img v-if="mediaSrc(item.icon)" :src="mediaSrc(item.icon)" width="94" height="94" alt=""><svg v-else viewBox="0 0 128 128" width="94" height="94" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#263b37"/><g fill="none" stroke="#e5c58e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#e6eee7" stroke-width="5" stroke-linecap="round"/></svg></span>`,'                <span class="mgd-kit-catalog__art-caption">GEMACHT F\xDCR DEIN SHOPWARE</span></div></header>','            <div class="mgd-kit-catalog__collection-bar"><p><strong>{{ recommendations.length }} Erweiterungen</strong><span>Installation nur von Hand</span></p></div>','            <p v-if="recStale" class="mgd-kit-catalog__stale">Die Liste konnte gerade nicht aktualisiert werden. Du siehst den letzten bekannten Stand.</p>','            <section class="mgd-kit-catalog__browser" aria-label="Plugins entdecken">','              <div v-if="recommendations.length" class="mgd-kit-catalog__toolbar">',`                <div class="mgd-kit-catalog__search"><label :for="uid + '-search'"><span aria-hidden="true">\u2315</span><span class="mgd-kit-catalog__sr">Plugins durchsuchen</span></label><input :id="uid + '-search'" v-model="search" type="search" placeholder="Was m\xF6chtest du verbessern?" autocomplete="off"></div>`,'                <label class="mgd-kit-catalog__select">Preis<select v-model="price"><option value="all">Alle Preise</option><option value="free">Kostenlos</option><option value="paid">Kostenpflichtig</option></select></label>',"              </div>",'              <div class="mgd-kit-catalog__browse-heading">',`                <div v-if="recommendations.length" class="mgd-kit-catalog__categories" role="group" aria-label="Kategorie filtern"><button type="button" :aria-pressed="String(category === 'all')" @click="category = 'all'">Alle entdecken</button><button v-for="c in categories" :key="c" type="button" :aria-pressed="String(category === c)" @click="category = c">{{ c }}</button></div>`,'                <div v-if="allTags.length" class="mgd-kit-catalog__tags" role="group" aria-label="Nach Tag filtern"><span class="mgd-kit-catalog__tags-title">Tags</span><button v-for="t in allTags" :key="t" type="button" :aria-pressed="String(pickedTags.indexOf(t) >= 0)" @click="toggleTag(t)">{{ t }}</button><button v-if="pickedTags.length" type="button" class="mgd-kit-catalog__tags-reset" @click="pickedTags = []">Alle Tags zur\xFCcksetzen</button></div>','                <p class="mgd-kit-catalog__count" aria-live="polite" aria-atomic="true">{{ countLabel }}</p>',"              </div>",'              <div class="mgd-kit-catalog__grid">','                <article v-for="item in filtered" :key="item.slug" class="mgd-kit-catalog__card" :style="accentStyle(item)">','                  <div class="mgd-kit-catalog__card-art">',`                    <img v-if="mediaSrc(item.image)" class="mgd-kit-catalog__card-background" :src="mediaSrc(item.image)" width="1080" height="360" :alt="item.imageAlt || ''" :aria-hidden="item.imageAlt ? null : 'true'">`,'                    <span class="mgd-kit-catalog__category">{{ item.category }}</span>','                    <img v-if="mediaSrc(item.icon)" class="mgd-kit-catalog__card-icon" :src="mediaSrc(item.icon)" width="78" height="78" alt=""><svg v-else class="mgd-kit-catalog__card-icon" viewBox="0 0 128 128" width="78" height="78" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#263b37"/><g fill="none" stroke="#e5c58e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#e6eee7" stroke-width="5" stroke-linecap="round"/></svg>','                    <span v-if="item.version" class="mgd-kit-catalog__version">v{{ item.version }}</span>',"                  </div>",'                  <div class="mgd-kit-catalog__card-body">',`                    <div class="mgd-kit-catalog__card-heading"><h4>{{ item.name }}</h4><span class="mgd-kit-catalog__price">{{ item.tier === 'free' ? 'Kostenlos' : 'Kostenpflichtig' }}</span></div>`,'                    <p class="mgd-kit-catalog__description">{{ item.description }}</p>','                    <ul v-if="features(item).length" class="mgd-kit-catalog__features"><li v-for="(f, j) in features(item)" :key="j">{{ f }}</li></ul>',`                    <div class="mgd-kit-catalog__card-status"><span :class="'mgd-kit-catalog__status mgd-kit-catalog__status--' + stateOf(item)">{{ statusLabel(item) }}</span></div>`,'                    <div class="mgd-kit-catalog__actions">',`                      <a class="mgd-kit-catalog__details" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" :aria-label="'Details zu ' + item.name" @click="openDetails(item, $event)">Details <span aria-hidden="true">\u2197</span></a>`,`                      <a class="mgd-kit-catalog__button" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" :aria-label="item.name + ' ansehen (neuer Tab)'">Ansehen</a>`,"                    </div>","                  </div>","                </article>","              </div>",'              <div v-if="filtered.length === 0" class="mgd-kit-catalog__empty"><span aria-hidden="true">\u2315</span>','                <h4>{{ recommendations.length ? "Noch nicht das Richtige dabei?" : "Hier ist gerade nichts gelistet." }}</h4>','                <p>{{ recommendations.length ? "Versuche einen anderen Suchbegriff oder setze die Filter zur\xFCck." : "Bitte schau sp\xE4ter noch einmal vorbei." }}</p>','                <button v-if="recommendations.length" class="mgd-kit-catalog__button" type="button" @click="resetFilters">Filter zur\xFCcksetzen</button>',"              </div>","            </section>",'            <footer class="mgd-kit-catalog__footer"><p><strong>Michael Gahn DESIGN</strong><span>Werkzeuge mit einem klaren Zweck.</span></p>','              <p>{{ recCentral ? "Katalog von theme.michael-gahn.de" : "Ersatzkatalog aktiv \xB7 Zentraler Feed derzeit nicht erreichbar" }}<template v-if="recChecked"><br><span>Gepr\xFCft: {{ recChecked }} \xB7 Zwischenspeicherung bis zu 15 Minuten</span></template></p></footer>',`            <dialog ref="dialog" class="mgd-kit-catalog__dialog" :aria-labelledby="uid + '-dialog-title'" @close="onDialogClose" @click="onDialogClick">`,'              <div class="mgd-kit-catalog__dialog-header"><p>MGD PLUGIN-KOLLEKTION</p><button ref="dialogClose" type="button" aria-label="Details schlie\xDFen" @click="closeDetails">\xD7</button></div>',`              <h2 :id="uid + '-dialog-title'">{{ dialogItem ? dialogItem.name : "Plugin-Details" }}</h2>`,'              <div v-if="dialogItem">',"                <p>{{ dialogItem.description }}</p>",'                <ul v-if="features(dialogItem).length"><li v-for="(f, j) in features(dialogItem)" :key="j">{{ f }}</li></ul>','                <p>{{ dialogItem.tier === "free" ? "Kostenlos erh\xE4ltlich." : "Kostenpflichtige Erweiterung. Informationen und Konditionen findest du beim Anbieter." }}</p>','                <a class="mgd-kit-catalog__button" :href="detailsUrl(dialogItem)" target="_blank" rel="noopener noreferrer">Mehr erfahren <span class="mgd-kit-catalog__sr">(neuer Tab)</span></a>',"              </div>","            </dialog>","          </div>","        </sw-card>",'        <sw-card v-if="status.install" title="Installation melden">','          <sw-switch-field :label="status.install.label" :value="status.install.enabled" :disabled="isSaving" @update:value="setInstall" @change="setInstall"></sw-switch-field>','          <p class="mgd-kit-small">{{ status.install.hint }}</p>','          <p class="mgd-kit-small" role="status">{{ status.install.status }}</p>',"        </sw-card>",`        <sw-card v-if="account" :title="accountTexts.title || 'Konto'">`,`          <template v-if="account.state === 'connected'">`,"            <p>{{ accountTexts.connected }} <strong>{{ account.name }}</strong></p>",'            <a class="sw-button" :href="accountLinks.open" target="_blank" rel="noopener noreferrer">{{ accountTexts.open }}</a>',`            <sw-button :disabled="isSaving" @click="accountDo('disconnect')">{{ accountTexts.disconnect }}</sw-button>`,"          </template>",`          <template v-else-if="account.state === 'open'">`,"            <p>{{ accountTexts.openText }}</p>",'            <a v-if="accountUrl" class="sw-button sw-button--primary" :href="accountUrl" target="_blank" rel="noopener noreferrer" @click="accountOpened">{{ accountTexts.confirm }}</a>',`            <sw-button v-else variant="primary" :disabled="isSaving" @click="accountDo('connect')">{{ accountTexts.connect }}</sw-button>`,'            <a class="sw-button" :href="accountLinks.register" target="_blank" rel="noopener noreferrer">{{ accountTexts.register }}</a>',"          </template>",`          <p v-else-if="account.state === 'off'">{{ accountTexts.offline }}</p>`,"          <p v-else>{{ accountTexts.needReport }}</p>",'          <p v-if="accountMessage" class="mgd-kit-small" role="status">{{ accountMessage }}</p>',"        </sw-card>",'        <sw-card v-if="status.license" title="Lizenz">','          <label :for="licenseId">Lizenzschl\xFCssel</label>','          <input :id="licenseId" v-model="licenseToken" type="password" autocomplete="off" spellcheck="false">','          <p v-if="status.license.hasToken" class="mgd-kit-small">Eingetragen ist ein Schl\xFCssel, der auf {{ status.license.hint }} endet.</p>','          <p role="status">{{ status.license.status }}</p>','          <p v-if="licenseMessage" role="status">{{ licenseMessage }}</p>',`          <sw-button variant="primary" :disabled="isSaving" @click="saveLicense('save')">Speichern</sw-button>`,`          <sw-button v-if="status.license.hasToken" :disabled="isSaving" @click="saveLicense('remove')">Entfernen</sw-button>`,'          <p class="mgd-kit-small">Zur Pr\xFCfung gehen nur der Lizenzschl\xFCssel und die Domain deines Shops an theme.michael-gahn.de.</p>',"        </sw-card>","      </template>","    </sw-card-view>","  </template>","</sw-page>"].join(`
`);function ce(e){return typeof e=="string"&&e.length<500&&!/[\s"'<>\\]/.test(e)&&G.some(function(i){return e.indexOf(i)===0})}function W(e){return String(e||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss")}function Ye(e){var i=new Date(e*1e3),l=function(d){return(d<10?"0":"")+d};return l(i.getUTCDate())+"."+l(i.getUTCMonth()+1)+"."+i.getUTCFullYear()+" \xB7 "+l(i.getUTCHours())+":"+l(i.getUTCMinutes())}function de(e){var i=e&&typeof e.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug)?e.slug:"";return"https://theme.michael-gahn.de/plugins/"+i}function q(e){return typeof e=="string"&&M.test(e)?e:""}function V(e){return typeof e=="string"&&e.length<1e6&&B.test(e)}function Je(e){if(!(!e||e.getElementById(u))){var i=e.createElement("style");i.id=u,i.textContent=Xe+(T.indexOf("{{")===0?"":T),e.head.appendChild(i)}}var ge={template:Ze,inject:["loginService","acl"],data:function(){return{isLoading:!0,loadError:!1,isUpdating:!1,isSaving:!1,status:{},recommendations:[],recStale:!1,recCentral:!0,recChecked:"",media:{},search:"",price:"all",category:"all",pickedTags:[],dialogItem:null,trigger:null,message:"",messageKey:"",messageOk:!1,fallback:null,licenseToken:"",licenseMessage:"",account:null,accountTexts:{},accountLinks:{},accountUrl:"",accountMessage:""}},computed:{title:function(){return"MGD AI Kennzeichnung"},updates:function(){return this.status.updates||{}},steps:function(){var e=this.fallback&&Array.isArray(this.fallback.steps)?this.fallback.steps:this.status.fallbackSteps;return Array.isArray(e)?e:[]},downloadLink:function(){return this.fallback&&this.fallback.url?this.fallback.url:this.updates.downloadUrl},licenseId:function(){return g+"-license"},uid:function(){return g+"-cat"},heroItems:function(){return this.recommendations.slice(0,3)},allTags:function(){var e=[];return(this.recommendations||[]).forEach(function(i){(Array.isArray(i.tags)?i.tags:[]).forEach(function(l){typeof l=="string"&&l&&e.indexOf(l)<0&&e.push(l)})}),e},categories:function(){var e=[];return this.recommendations.forEach(function(i){typeof i.category=="string"&&i.category&&e.indexOf(i.category)<0&&e.push(i.category)}),e},filtered:function(){var e=this,i=W(e.search).trim().split(/\s+/).filter(Boolean);return e.recommendations.filter(function(l){var d=Array.isArray(l.tags)?l.tags:[],w=W([l.name,l.description,l.category].concat(e.features(l),d).join(" ")),k=e.pickedTags.every(function(S){return d.indexOf(S)>=0});return k&&(e.category==="all"||l.category===e.category)&&(e.price==="all"||l.tier===e.price)&&i.every(function(S){return w.indexOf(S)>=0})})},countLabel:function(){var e=this.filtered.length;return e+" "+(e===1?"Plugin":"Plugins")}},created:function(){Je(n.document),this.load()},methods:{isLink:ce,detailsUrl:de,setRecommendations:function(e){var i=Array.isArray(e.items)?e.items:[];this.recommendations=i.filter(function(l){return l&&typeof l.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(l.slug)&&typeof l.name=="string"}),this.recStale=e.source==="stale"||e.source==="fallback",this.recCentral=e.source==="fresh"||e.source==="cache"||e.source==="stale",this.recChecked=typeof e.checkedAt=="number"&&e.checkedAt>0?Ye(e.checkedAt):""},loadMedia:function(){var e=this,i=[];return e.recommendations.forEach(function(l){[l.icon,l.image].forEach(function(d){q(d)&&i.indexOf(d)<0&&i.push(d)})}),i.reduce(function(l,d){return l.then(function(){return e.http().get(m+"/media/"+d,e.opts()).then(function(w){var k=w&&w.data?w.data.data:"";if(V(k)){var S=Object.assign({},e.media);S[d]=k,e.media=S}}).catch(function(){})})},Promise.resolve())},mediaSrc:function(e){var i=q(e);return i&&V(this.media[i])?this.media[i]:""},features:function(e){return e&&Array.isArray(e.features)?e.features.filter(function(i){return typeof i=="string"}).slice(0,3):[]},accentStyle:function(e){return e&&typeof e.accent=="string"&&C.test(e.accent)?{"--mgd-kit-cat-accent":e.accent}:{}},stateOf:function(e){return e&&(e.state==="installed"||e.state==="update")?e.state:"available"},statusLabel:function(e){return e&&e.active===!0?"Aktiv":e&&e.installed===!0?"Installiert \xB7 inaktiv":"F\xFCr deinen Shop"},resetFilters:function(){this.search="",this.price="all",this.category="all",this.pickedTags=[]},toggleTag:function(e){var i=this.pickedTags.indexOf(e);this.pickedTags=i>=0?this.pickedTags.filter(function(l){return l!==e}):this.pickedTags.concat([e])},openDetails:function(e,i){var l=this.$refs?this.$refs.dialog:null;!l||typeof l.showModal!="function"||(i&&(i.preventDefault(),this.trigger=i.currentTarget||null),this.dialogItem=e,l.showModal(),this.$refs.dialogClose&&this.$refs.dialogClose.focus())},closeDetails:function(){this.$refs&&this.$refs.dialog&&this.$refs.dialog.close()},onDialogClick:function(e){e&&this.$refs&&e.target===this.$refs.dialog&&this.closeDetails()},onDialogClose:function(){this.trigger&&typeof this.trigger.focus=="function"&&this.trigger.focus()},http:function(){return Shopware.Application.getContainer("init").httpClient},opts:function(){return{headers:{Authorization:"Bearer "+this.loginService.getToken(),"Content-Type":"application/json"}}},load:function(){var e=this;return e.isLoading=!0,e.http().get(m+"/status",e.opts()).then(function(i){return e.status=i&&i.data?i.data:{},e.loadError=!1,e.loadAccount(),e.http().get(m+"/recommendations",e.opts()).then(function(l){return e.setRecommendations(l&&l.data?l.data:{}),e.loadMedia()}).catch(function(){e.recommendations=[],e.recStale=!0,e.recCentral=!1})}).catch(function(){e.loadError=!0}).then(function(){e.isLoading=!1})},runUpdate:function(){var e=this;return e.isUpdating||!O.every(function(i){return e.acl.can(i)})?null:(e.isUpdating=!0,e.message="",e.fallback=null,e.http().post(m+"/update",{},e.opts()).then(function(i){var l=i&&i.data?i.data:{};return l.ok===!0&&l.step==="uploaded"?(e.show(l),e.http().post(m+"/update/finish",{},e.opts()).then(function(d){e.show(d&&d.data?d.data:{})}).catch(function(d){if(d&&d.response&&d.response.status===404)return e.showKey("finishMissing"),null;throw d})):(e.show(l),null)}).catch(function(i){e.show(i&&i.response&&i.response.data?i.response.data:{})}).then(function(){e.isUpdating=!1}))},showKey:function(e){this.messageKey=e,this.messageOk=!1,this.message=z[e]||"",this.fallback=null},show:function(e){this.messageKey="",this.messageOk=e.ok===!0,this.message=typeof e.message=="string"?e.message:"Das Update hat nicht geklappt.",this.fallback=e.ok===!0?null:e.fallback||{url:this.updates.downloadUrl,steps:this.status.fallbackSteps}},setInstall:function(e){var i=this;return typeof e!="boolean"||!i.status.install||e===i.status.install.enabled||i.isSaving?null:(i.isSaving=!0,i.http().post(m+"/install-report",{enabled:e},i.opts()).then(function(l){l&&l.data&&l.data.install&&(i.status.install=l.data.install)}).catch(function(){i.status.install=Object.assign({},i.status.install,{status:"Das Speichern hat nicht geklappt."})}).then(function(){i.isSaving=!1}))},loadAccount:function(e){var i=this;return i.http().get(m+"/account"+(e===!0?"?fresh=1":""),i.opts()).then(function(l){var d=l&&l.data?l.data:{};i.accountTexts=d.texts||{},i.accountLinks=d.links||{},i.account=d.account||null}).catch(function(){i.account=null})},accountDo:function(e){var i=this;return i.isSaving?null:(i.isSaving=!0,i.accountMessage="",i.http().post(m+"/account",{do:e},i.opts()).then(function(l){var d=l&&l.data?l.data:{};i.accountMessage=d.message||"",i.accountUrl=typeof d.url=="string"&&d.url.indexOf("https://theme.michael-gahn.de/")===0?d.url:"",d.account&&(i.account=d.account)}).catch(function(){i.accountMessage="Das hat nicht geklappt."}).then(function(){i.isSaving=!1}))},accountOpened:function(){var e=this;setTimeout(function(){e.accountUrl="",e.accountMessage=""},500),window.addEventListener("focus",function i(){window.removeEventListener("focus",i),e.loadAccount(!0)})},saveLicense:function(e){var i=this;return i.isSaving=!0,i.http().post(m+"/license",{action:e,token:e==="save"?i.licenseToken:""},i.opts()).then(function(l){var d=l&&l.data?l.data:{};i.licenseMessage=d.message||"",d.license&&(i.status.license=d.license)}).catch(function(l){var d=l&&l.response&&l.response.data?l.response.data:{};i.licenseMessage=d.message||"Das hat nicht geklappt."}).then(function(){i.licenseToken="",i.isSaving=!1})}}};(function(){"use strict";if(window.MGDColor)return;let e={pick:"Farbe w\xE4hlen",dialog:"Farbw\xE4hler",area:"S\xE4ttigung und Helligkeit",areaValue:"S\xE4ttigung %s %, Helligkeit %v %",hue:"Farbton",hex:"HEX",copy:"Kopieren",copied:"Kopiert",copyFail:"Kopieren hat nicht geklappt. Das Feld ist markiert, bitte mit Strg+C (Mac: Cmd+C) kopieren.",quick:"Schnellfarben",recent:"Zuletzt benutzt",mine:"Meine Farben",save:"Farbe speichern",remove:"%c entfernen",empty:"Noch keine Farben gespeichert.",done:"Fertig",cancel:"Abbrechen",clear:"Leeren",invalid:"Bitte eine Farbe wie #1A2B3C eingeben.",none:"keine"},i=["#000000","#FFFFFF","#1E2C2C","#D6C49A","#B73843","#2271B1","#00A32A","#DBA617","#8C5BD6","#F0F0F1"],l=24,d=8,w=/^#[0-9A-F]{6}$/,k=t=>{let o=String(t||"").trim().toUpperCase();return o.startsWith("#")||(o="#"+o),/^#[0-9A-F]{3}$/.test(o)&&(o="#"+o[1]+o[1]+o[2]+o[2]+o[3]+o[3]),w.test(o)?o:null},S=t=>[1,3,5].map(o=>parseInt(t.slice(o,o+2),16)),ue=(t,o,s)=>"#"+[t,o,s].map(c=>Math.round(c).toString(16).padStart(2,"0")).join("").toUpperCase(),he=t=>{let[o,s,c]=S(t).map(dt=>dt/255),p=Math.max(o,s,c),y=Math.min(o,s,c),_=p-y,Se=0;return _&&(Se=p===o?(s-c)/_%6:p===s?(c-o)/_+2:(o-s)/_+4),{h:(Se*60+360)%360,s:p?_/p:0,v:p}},X=({h:t,s:o,v:s})=>{let c=p=>{let y=(p+t/60)%6;return(s-s*o*Math.max(0,Math.min(y,4-y,1)))*255};return ue(c(5),c(3),c(1))},Z=(t,o,s)=>Math.min(s,Math.max(o,t)),fe=(t,o)=>Object.keys(o).reduce((s,c)=>s.split("%"+c).join(o[c]),t),h=(t,o,s)=>{let c=document.createElement(t);return o&&(c.className=o),Object.entries(s||{}).forEach(([p,y])=>c.setAttribute(p,y)),c},$=(t,o)=>(Array.isArray(t)?t:[]).map(k).filter((s,c,p)=>s&&p.indexOf(s)===c).slice(0,o),Y={load:async()=>{try{return JSON.parse(localStorage.getItem("mgd-color")||"{}")}catch{return{}}},save:async t=>{try{localStorage.setItem("mgd-color",JSON.stringify(t))}catch{}}},v=null,ot=async()=>{if(v)return v;let t={};try{t=await Y.load()||{}}catch{t={}}return v={mine:$(t.mine,l),recent:$(t.recent,d)},v},J=()=>{try{Y.save({mine:v.mine,recent:v.recent})}catch{}},f=null,r={},x=null,b={h:0,s:0,v:0},A="",be=null,rt=()=>{f=h("div","mgd-color",{role:"dialog","aria-label":e.dialog,hidden:""}),r.area=h("div","mgd-color__area",{role:"slider",tabindex:"0","aria-label":e.area,"aria-valuemin":"0","aria-valuemax":"100"}),r.thumb=h("span","mgd-color__thumb",{"aria-hidden":"true"}),r.area.append(r.thumb),r.hue=h("input","mgd-color__hue",{type:"range",min:"0",max:"360",step:"1","aria-label":e.hue});let t=h("div","mgd-color__row");r.preview=h("span","mgd-color__preview",{"aria-hidden":"true"});let o="mgd-color-hex-"+Math.random().toString(36).slice(2,8),s=h("label","mgd-color__label",{for:o});s.textContent=e.hex,r.hex=h("input","mgd-color__hex",{id:o,type:"text",maxlength:"7",spellcheck:"false",autocomplete:"off",inputmode:"text"}),r.copy=h("button","mgd-color__btn",{type:"button"}),r.copy.textContent=e.copy,t.append(r.preview,s,r.hex,r.copy),r.msg=h("p","mgd-color__msg",{role:"status","aria-live":"polite"}),r.quick=Q(e.quick),r.recent=Q(e.recent),r.mine=Q(e.mine),r.save=h("button","mgd-color__btn mgd-color__save",{type:"button"}),r.save.textContent=e.save,r.mine.box.after(r.save);let c=h("div","mgd-color__foot");r.clear=h("button","mgd-color__btn mgd-color__clear",{type:"button"}),r.clear.textContent=e.clear,r.cancel=h("button","mgd-color__btn",{type:"button"}),r.cancel.textContent=e.cancel,r.done=h("button","mgd-color__btn mgd-color__btn--primary",{type:"button"}),r.done.textContent=e.done,c.append(r.clear,r.cancel,r.done),f.append(r.area,r.hue,t,r.msg,r.quick.wrap,r.recent.wrap,r.mine.wrap,c),document.body.append(f),lt()};function Q(t){let o=h("div","mgd-color__group"),s=h("p","mgd-color__title");s.textContent=t;let c=h("div","mgd-color__swatches",{role:"list"});return o.append(s,c),{wrap:o,box:c}}let P=(t,o,s)=>{if(t.box.replaceChildren(),!o.length&&s){let c=h("p","mgd-color__empty");c.textContent=e.empty,t.box.append(c)}o.forEach(c=>{let p=h("span","mgd-color__item",{role:"listitem"}),y=h("button","mgd-color__chip",{type:"button","aria-label":c,title:c,"data-c":c});if(y.style.background=c,p.append(y),s){let _=h("button","mgd-color__del",{type:"button","aria-label":fe(e.remove,{c}),"data-del":c});_.textContent="\xD7",p.append(_)}t.box.append(p)}),!s&&!o.length?t.wrap.hidden=!0:t.wrap.hidden=!1},D=(t,o)=>{let s=X(b);r.area.style.setProperty("--mgd-hue","hsl("+b.h+" 100% 50%)"),r.thumb.style.left=b.s*100+"%",r.thumb.style.top=(1-b.v)*100+"%",r.thumb.style.background=s,r.area.setAttribute("aria-valuenow",String(Math.round(b.s*100))),r.area.setAttribute("aria-valuetext",fe(e.areaValue,{s:Math.round(b.s*100),v:Math.round(b.v*100)})),t!=="hue"&&(r.hue.value=String(Math.round(b.h))),t!=="hex"&&(r.hex.value=s),r.preview.style.background=s,o||te(s)};function ee(t,o){t.classList.toggle("mgd-color__swatch--empty",!o),t.style.background=o||"",t.setAttribute("aria-label",e.pick+": "+(o||e.none))}let te=t=>{x&&(x.input.value=t,ee(x.btn,t),x.input.dispatchEvent(new Event("input",{bubbles:!0})))},ke=(t,o)=>{let s=k(t);if(!s)return!1;let c=b.h;return b=he(s),b.s===0&&(b.h=c),D(o),!0},ve=t=>{let o=r.area.getBoundingClientRect();b.s=Z((t.clientX-o.left)/o.width,0,1),b.v=1-Z((t.clientY-o.top)/o.height,0,1),D()};function lt(){r.area.addEventListener("pointerdown",t=>{r.area.setPointerCapture(t.pointerId),ve(t),r.area.focus()}),r.area.addEventListener("pointermove",t=>{r.area.hasPointerCapture(t.pointerId)&&ve(t)}),r.area.addEventListener("keydown",t=>{let o=t.shiftKey?.1:.01,s={ArrowLeft:["s",-o],ArrowRight:["s",o],ArrowUp:["v",o],ArrowDown:["v",-o]}[t.key];s&&(t.preventDefault(),b[s[0]]=Z(b[s[0]]+s[1],0,1),D())}),r.hue.addEventListener("input",()=>{b.h=Number(r.hue.value),D("hue")}),r.hex.addEventListener("input",()=>{let t=k(r.hex.value);r.msg.textContent=t||r.hex.value.length<4?"":e.invalid,t&&ke(t,"hex")}),r.copy.addEventListener("click",()=>{let t=X(b),o=()=>{r.msg.textContent=e.copied+": "+t},s=()=>{r.hex.value=t,r.hex.focus(),r.hex.select();let c=!1;try{c=document.execCommand&&document.execCommand("copy")}catch{c=!1}r.msg.textContent=c?e.copied+": "+t:e.copyFail};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t).then(o,s):s()}),f.addEventListener("click",t=>{let o=t.target.closest("[data-del]");if(o){v.mine=v.mine.filter(c=>c!==o.dataset.del),J(),P(r.mine,v.mine,!0),r.save.focus();return}let s=t.target.closest("[data-c]");s&&ke(s.dataset.c)}),r.save.addEventListener("click",()=>{let t=X(b);v.mine=$([t,...v.mine],l),J(),P(r.mine,v.mine,!0)}),r.clear.addEventListener("click",()=>{te(""),A="",I(!0)}),r.cancel.addEventListener("click",()=>I(!1)),r.done.addEventListener("click",()=>I(!0)),f.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),I(!1)),t.key==="Tab"&&st(t)}),document.addEventListener("pointerdown",t=>{!f.hidden&&!f.contains(t.target)&&(!x||t.target!==x.btn)&&I(!0)}),window.addEventListener("resize",()=>{f.hidden||xe()})}function st(t){let o=[...f.querySelectorAll("button, input, [tabindex='0']")].filter(p=>!p.closest("[hidden]"));if(!o.length)return;let s=o[0],c=o[o.length-1];t.shiftKey&&document.activeElement===s?(t.preventDefault(),c.focus()):!t.shiftKey&&document.activeElement===c&&(t.preventDefault(),s.focus())}let xe=()=>{if(f.classList.toggle("mgd-color--sheet",window.innerWidth<600),window.innerWidth<600){f.style.left=f.style.top="";return}let t=x.btn.getBoundingClientRect(),o=f.offsetWidth,s=f.offsetHeight,c=t.left+window.scrollX,p=t.bottom+window.scrollY+6;c+o>window.scrollX+document.documentElement.clientWidth-8&&(c=window.scrollX+document.documentElement.clientWidth-o-8),t.bottom+s+6>window.innerHeight&&t.top-s-6>0?p=t.top+window.scrollY-s-6:t.bottom+s+6>window.innerHeight&&(p=window.scrollY+Math.max(8,window.innerHeight-s-8)),f.style.left=Math.max(8,c)+"px",f.style.top=Math.max(8,p)+"px"},_e=async t=>{f||rt(),await ot(),x=t,be=t.btn,A=k(t.input.value)||"",b=he(A||"#000000"),r.msg.textContent="",P(r.quick,i,!1),P(r.recent,v.recent,!1),P(r.mine,v.mine,!0),f.hidden=!1,t.btn.setAttribute("aria-expanded","true"),D(void 0,!0),xe(),r.area.focus()},I=t=>{if(!x||f.hidden)return;if(!t)te(A);else{let s=k(x.input.value);s&&s!==A&&(v.recent=$([s,...v.recent],d),J())}x.input.dispatchEvent(new Event("change",{bubbles:!0})),x.btn.setAttribute("aria-expanded","false"),f.hidden=!0;let o=be;x=null,o&&o.focus()},we=t=>{if(!t||t.dataset.mgdColorReady)return;t.dataset.mgdColorReady="1";let o=t.type==="color"?t.getAttribute("value")||"":t.value,s=k(o)||"";t.type==="color"&&(t.type="text"),t.value=s,t.classList.add("mgd-color__input"),t.setAttribute("maxlength","7"),t.setAttribute("spellcheck","false");let c=h("span","mgd-color__field");t.before(c);let p=h("button","mgd-color__swatch",{type:"button","aria-haspopup":"dialog","aria-expanded":"false"});ee(p,s),c.append(p,t);let y={input:t,btn:p};p.addEventListener("click",()=>x===y&&!f.hidden?I(!0):_e(y)),t.addEventListener("input",()=>{let _=k(t.value);(_||t.value==="")&&ee(p,_||"")}),t.addEventListener("blur",()=>{let _=k(t.value);_&&(t.value=_)})},ct=(t,o)=>{if(!t||!o||o.dataset.mgdColorReady)return;o.dataset.mgdColorReady="1",o.setAttribute("aria-haspopup","dialog");let s={input:t,btn:o};o.addEventListener("click",c=>{c.preventDefault(),c.stopImmediatePropagation(),x===s&&f&&!f.hidden?I(!0):_e(s)},!0)},ye="input[type=color], input.wp-color-picker, input[data-mgd-color]",ne=t=>(t||document).querySelectorAll(ye).forEach(we);window.MGDColor={texts:e,attach:we,bind:ct,init:ne,addSelector:t=>{typeof t=="string"&&t.trim()!==""&&(ye+=", "+t)},norm:k,setStore:t=>{t&&typeof t.load=="function"&&typeof t.save=="function"&&(Y=t,v=null)},setTexts:t=>Object.assign(e,t||{})},ne(),document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>ne())})();var pe=`/* MGD Farbw\xE4hler - Hell/Dunkel per prefers-color-scheme, ohne externe Schriften */
.mgd-color {
  --mgd-c-bg: #ffffff;
  --mgd-c-fg: #1d2327;
  --mgd-c-muted: #50575e;
  --mgd-c-line: #dcdcde;
  --mgd-c-soft: #f6f7f7;
  --mgd-c-accent: #1e2c2c;
  --mgd-c-accent-fg: #ffffff;
  --mgd-c-focus: #2271b1;
  position: absolute;
  z-index: 100100;
  width: 296px;
  max-height: calc(100vh - 16px);
  overflow: auto;
  box-sizing: border-box;
  padding: 14px;
  border: 1px solid var(--mgd-c-line);
  border-radius: 14px;
  background: var(--mgd-c-bg);
  color: var(--mgd-c-fg);
  box-shadow: 0 12px 32px rgba(0, 0, 0, .18), 0 2px 6px rgba(0, 0, 0, .08);
  font: 13px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
@media (prefers-color-scheme: dark) {
  .mgd-color {
    --mgd-c-bg: #1e2124;
    --mgd-c-fg: #f0f0f1;
    --mgd-c-muted: #a7aaad;
    --mgd-c-line: #3c434a;
    --mgd-c-soft: #2c3338;
    --mgd-c-accent: #d6c49a;
    --mgd-c-accent-fg: #1e2c2c;
    --mgd-c-focus: #72aee6;
  }
  .mgd-color__chip, .mgd-color__preview { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .28); }
}
.mgd-color[hidden] { display: none; }
.mgd-color *, .mgd-color *::before, .mgd-color *::after { box-sizing: border-box; }
.mgd-color :focus-visible { outline: 3px solid var(--mgd-c-focus); outline-offset: 2px; }

/* Farbfl\xE4che */
.mgd-color__area {
  position: relative;
  height: 160px;
  border-radius: 10px;
  background: linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, var(--mgd-hue, red));
  cursor: crosshair;
  touch-action: none;
}
.mgd-color__thumb {
  position: absolute;
  width: 20px;
  height: 20px;
  margin: -10px 0 0 -10px;
  border: 3px solid #fff;
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, .35), 0 2px 4px rgba(0, 0, 0, .3);
  pointer-events: none;
}

/* Farbton-Regler */
.mgd-color__hue {
  -webkit-appearance: none;
  appearance: none;
  display: block;
  width: 100%;
  height: 14px;
  margin: 14px 0 12px;
  border-radius: 7px;
  background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  cursor: pointer;
}
.mgd-color__hue::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border: 3px solid #fff; border-radius: 50%; background: transparent; box-shadow: 0 0 0 1px rgba(0, 0, 0, .35); }
.mgd-color__hue::-moz-range-thumb { width: 14px; height: 14px; border: 3px solid #fff; border-radius: 50%; background: transparent; box-shadow: 0 0 0 1px rgba(0, 0, 0, .35); }

.mgd-color__row { display: flex; align-items: center; gap: 8px; }
.mgd-color__preview { flex: 0 0 32px; height: 32px; border-radius: 8px; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .15); }
.mgd-color__label { font-weight: 600; color: var(--mgd-c-muted); }
.mgd-color__hex {
  flex: 1 1 auto;
  min-width: 0;
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--mgd-c-line);
  border-radius: 8px;
  background: var(--mgd-c-soft);
  color: var(--mgd-c-fg);
  font: 600 13px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  text-transform: uppercase;
}
.mgd-color__btn {
  min-height: 32px;
  padding: 0 12px;
  border: 1px solid var(--mgd-c-line);
  border-radius: 8px;
  background: var(--mgd-c-soft);
  color: var(--mgd-c-fg);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.mgd-color__btn:hover { border-color: var(--mgd-c-muted); }
.mgd-color__btn--primary { border-color: var(--mgd-c-accent); background: var(--mgd-c-accent); color: var(--mgd-c-accent-fg); }
.mgd-color__msg { min-height: 1.4em; margin: 6px 0 0; color: var(--mgd-c-muted); font-size: 12px; }

.mgd-color__group { margin-top: 8px; }
.mgd-color__title { margin: 0 0 6px; color: var(--mgd-c-muted); font-size: 11px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
.mgd-color__swatches { display: flex; flex-wrap: wrap; gap: 6px; }
.mgd-color__item { position: relative; display: inline-flex; }
.mgd-color__chip {
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .18);
  cursor: pointer;
}
.mgd-color__del {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 1px solid var(--mgd-c-line);
  border-radius: 50%;
  background: var(--mgd-c-bg);
  color: var(--mgd-c-fg);
  font-size: 12px;
  line-height: 14px;
  cursor: pointer;
  opacity: 0;
}
.mgd-color__item:hover .mgd-color__del, .mgd-color__del:focus-visible { opacity: 1; }
@media (hover: none) { .mgd-color__del { opacity: 1; } }
.mgd-color__empty { margin: 0; color: var(--mgd-c-muted); font-size: 12px; }
.mgd-color__save { width: 100%; margin-top: 8px; }
.mgd-color__clear { margin-right: auto; }
.mgd-color__foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--mgd-c-line); }

/* schmal: Blatt von unten, gro\xDFe Ziele */
.mgd-color--sheet {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  width: auto;
  max-height: 88vh;
  overflow: auto;
  border-radius: 16px 16px 0 0;
}
.mgd-color--sheet .mgd-color__area { height: 200px; }
.mgd-color--sheet .mgd-color__chip { width: 36px; height: 36px; }
.mgd-color--sheet .mgd-color__btn { min-height: 44px; }

/* Feld im Formular */
.mgd-color__field { display: inline-flex; align-items: center; gap: 6px; vertical-align: middle; }
.mgd-color__swatch {
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, .25);
  border-radius: 8px;
  box-shadow: inset 0 0 0 2px #fff;
  cursor: pointer;
}
.mgd-color__swatch--empty { background: repeating-conic-gradient(#c3c4c7 0 25%, #fff 0 50%) 0 0 / 10px 10px !important; }
.mgd-color__input { width: 7.5em; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; text-transform: uppercase; }
@media (prefers-reduced-motion: no-preference) { .mgd-color { transition: opacity .12s ease; } }
`,Qe="MGDAIImageLabels",et=!1;function tt(){var e=function(){return Shopware.Application.getContainer("init").httpClient},i=function(){return{headers:{Authorization:"Bearer "+Shopware.Service("loginService").getToken(),"Content-Type":"application/json"}}},l=function(){try{return JSON.parse(n.localStorage.getItem("mgd-color-recent")||"[]")}catch{return[]}};return{load:function(){return e().get(m+"/colors",i()).then(function(d){return{mine:d&&d.data&&d.data.mine||[],recent:l()}}).catch(function(){return{mine:[],recent:l()}})},save:function(d){try{n.localStorage.setItem("mgd-color-recent",JSON.stringify(d.recent||[]))}catch{}return e().post(m+"/colors",{mine:d.mine||[]},i()).catch(function(){})}}}function me(e){try{var i=n.MGDColor;if(!i||!e||!e.$el||!e.$el.querySelector)return;var l=String(e.$attrs&&e.$attrs.name||e.name||""),d=et&&!!(e.$el.closest&&e.$el.closest(".sw-theme-manager-detail"));if(l.indexOf(Qe+".config.")!==0&&!d)return;if(!document.getElementById("mgd-color-style")&&pe.indexOf("{{")!==0){var w=document.createElement("style");w.id="mgd-color-style",w.textContent=pe,document.head.appendChild(w)}i.setStore(tt());var k=e.$el.querySelector("input"),S=e.$el.querySelector(".sw-colorpicker__previewWrapper, .sw-colorpicker__preview-wrapper, .sw-colorpicker__preview");k&&S&&i.bind(k,S)}catch{}}function nt(){Shopware.Component.override&&Shopware.Component.override("sw-colorpicker",{mounted:function(){var e=this;e.$nextTick(function(){me(e)})}})}var it={PRODUCT:a,colorBind:me,MODULE:g,TEXTS:z,CATALOG_CSS:T,isLink:ce,detailsUrl:de,mediaName:q,isDataUri:V,normalize:W,component:ge};if(typeof module<"u"&&module.exports&&(module.exports=it),!(typeof Shopware>"u")){Shopware.Component.register(g+"-page",ge),nt();var at=!0;Shopware.Module.register(g,{type:"plugin",name:g,title:"MGD AI Kennzeichnung",description:"Updates, weitere Plugins und Einstellungen",color:"#1f2d3d",icon:"regular-cog",routes:{index:{component:g+"-page",path:"index",meta:{parentPath:"sw.settings.index.plugins",privilege:"system_config:read"}}},settingsItem:at?[{name:g,to:g.replace(/-/g,".")+".index",label:"MGD AI Kennzeichnung",group:"plugins",icon:"regular-cog",privilege:"system_config:read"}]:[]})}})(typeof window<"u"?window:void 0);Shopware.Locale.extend("de-DE",ze);Shopware.Locale.extend("en-GB",Ie);})();

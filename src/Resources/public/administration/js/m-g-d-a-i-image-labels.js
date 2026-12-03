(()=>{var Ce=`<sw-media-collapse v-if="images.length || busy" :title="$t('mgd-ai-image-labels.bulk.title')" :expand-on-loading="true">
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
`;var K={status:["none","generated","partially-generated","modified","deepfake"],position:["top-left","top-right","bottom-left","bottom-right"],theme:["auto","light","dark"]};function F(n){return[...new Map(n.filter(a=>a.getEntityName?.()==="media"&&a.mediaType?.name==="IMAGE").map(a=>[a.id,a])).values()]}function oe(n){let a={};for(let[g,h]of Object.entries(K)){let f=n[g];if(!(f===""||f===void 0)){if(!h.includes(f))throw new Error("Invalid label value");a[`mgd_ai_${g}`]=f}}return a}async function Te({items:n,values:a,repository:g,context:h,canEdit:f,onProgress:q=()=>{}}){if(!f())throw new Error("Missing media permission");let B=oe(a);if(!Object.keys(B).length)throw new Error("Empty label change");let $=F(n),j={...h},C={saved:[],failed:[]};for(let T of $){try{if(!f())throw new Error("Missing media permission");let z=await g.get(T.id,j);if(!F([z]).length)throw new Error("Image no longer available");z.customFields={...z.customFields??{},...B},await g.save(z,j),C.saved.push(T.id)}catch{C.failed.push(T.id)}q(C.saved.length+C.failed.length,$.length)}return C}Shopware.Component.register("mgd-ai-media-bulk",{template:Ce,inject:["repositoryFactory","acl"],props:{items:{type:Array,required:!0}},data(){return{values:{status:"",position:"",theme:""},busy:!1,progress:"",outcome:""}},computed:{images(){return F(this.items)},allowed(){return this.acl.can("media.editor")},changed(){return Object.keys(oe(this.values)).length>0},fields(){return Object.keys(K)},options(){return K},selectionKey(){return this.images.map(n=>n.id).sort().join(",")}},watch:{selectionKey(){this.busy||(this.outcome="",this.values={status:"",position:"",theme:""})}},methods:{label(n,a){let g=a.replace(/-([a-z])/g,(h,f)=>f.toUpperCase());return this.$t(`mgd-ai-image-labels.preview.${n}.${g}`)},async apply(){if(!(this.busy||!this.allowed||!this.changed||!this.images.length)){this.busy=!0,this.outcome="",this.progress="";try{let n=await Te({items:this.items,values:this.values,repository:this.repositoryFactory.create("media"),context:Shopware.Context.api,canEdit:()=>this.acl.can("media.editor"),onProgress:(a,g)=>{this.progress=`${a} / ${g}`}});this.outcome=this.$t("mgd-ai-image-labels.bulk.result",{saved:n.saved.length,failed:n.failed.length}),this.values={status:"",position:"",theme:""}}catch{this.outcome=this.$t("mgd-ai-image-labels.bulk.error")}finally{this.busy=!1,this.progress=""}}}}});var ze=`{% block sw_media_quickinfo_multiple_file_names %}
    <mgd-ai-media-bulk v-if="editable" :items="items" />
    {% parent %}
{% endblock %}
`;Shopware.Component.override("sw-media-quickinfo-multiple",{template:ze});var Ie={"mgd-ai-image-labels":{preview:{title:"Vorschau der KI-Bildkennzeichnung",helpText:"Die Vorschau wird nur lokal aktualisiert. Speichern Sie \xC4nderungen mit der vorhandenen Shopware-Speicheraktion der Custom Fields.",imageAlt:"Lokale Vorschau des ausgew\xE4hlten Bildmediums",missingImage:"F\xFCr dieses Bild ist noch keine lokale Vorschau verf\xFCgbar.",announcement:"Vorschau: Status {status}, Position {position}, Darstellung {theme}.",status:{none:"KEINE SICHTBARE KENNZEICHNUNG",generated:"KI-GENERIERT",partiallyGenerated:"TEILWEISE KI-GENERIERT",modified:"MIT KI BEARBEITET",deepfake:"KI-DEEPFAKE"},position:{topLeft:"oben links",topRight:"oben rechts",bottomLeft:"unten links",bottomRight:"unten rechts"},theme:{auto:"automatisch",light:"hell",dark:"dunkel"}},philosophy:{label:"Unsere Haltung zu KI-Bildern",preview:"Transparente Informationen zur Erstellung und Bearbeitung von Bildern.",contentLabel:"Inhalt",defaultContent:"<h2>Unser Umgang mit KI-Bildern</h2><p>Wir kennzeichnen Bilder transparent, wenn sie vollst\xE4ndig oder teilweise mit k\xFCnstlicher Intelligenz erstellt oder bearbeitet wurden.</p><p>So k\xF6nnen Sie Inhalte bewusst einordnen. Die Kennzeichnung ver\xE4ndert weder Produktinformationen noch Ihre Privatsph\xE4re.</p>"},settings:{title:"MGD KI-Bildkennzeichnung",description:"Erstellen Sie einmalig ein unverkn\xFCpftes Erlebniswelten-Layout mit Ihrer zweisprachigen AI-Philosophie.",cardTitle:"AI-Philosophie als Erlebniswelt",noPublishNotice:"Die Aktion ver\xF6ffentlicht oder verkn\xFCpft nichts. Pr\xFCfen, bearbeiten und ver\xF6ffentlichen Sie das Layout anschlie\xDFend bewusst in den Erlebniswelten.",action:"Erlebniswelt vorbereiten",missingPermission:"F\xFCr diese Aktion fehlen Rechte f\xFCr Systemkonfiguration, CMS-Seiten, Sektionen, Bl\xF6cke oder Elemente.",successCreated:"Die Erlebniswelt wurde sicher vorbereitet.",successExisting:"Die bereits vorhandene plugin-eigene Erlebniswelt wurde gefunden.",error:"Die Erlebniswelt konnte nicht vorbereitet werden. Bitte pr\xFCfen Sie Berechtigung und Systemprotokoll.",openEditor:"In Erlebniswelten \xF6ffnen"},cms:{background:{label:"Gekennzeichnetes Hintergrundbild",preview:"Lokales Hintergrundbild mit KI-Kennzeichnung",contentPlaceholder:"Inhalte des Erlebniswelten-Blocks",fields:{media:"Bildmedium",minHeight:"Mindesth\xF6he",horizontalPosition:"Horizontale Bildposition",verticalPosition:"Vertikale Bildposition",decorative:"Bild ist rein dekorativ",fallbackColor:"Sichere Hintergrundfarbe",altText:"Alternativtext",altTextHelp:"Beschreiben Sie knapp den Inhalt oder Zweck des Bildes. Lassen Sie das Feld nur bei ausdr\xFCcklich dekorativen Bildern leer."},validation:{imageOnly:"Bitte w\xE4hlen Sie ausschlie\xDFlich ein Bildmedium. Dokumente, Videos und andere Dateien sind nicht zul\xE4ssig.",missingAltText:"F\xFCr ein nicht dekoratives Bild fehlt ein Alternativtext. Ohne Beschreibung k\xF6nnen blinde Nutzer den Bildinhalt nicht erfassen."},options:{minHeight:{"240":"Kompakt (240 px)","320":"Standard (320 px)","480":"Gro\xDF (480 px)","640":"Sehr gro\xDF (640 px)"},horizontalPosition:{left:"Links",center:"Mitte",right:"Rechts"},verticalPosition:{top:"Oben",center:"Mitte",bottom:"Unten"},fallbackColor:{"neutral-light":"Neutral hell","neutral-dark":"Neutral dunkel",brand:"Blau"}}}},bulk:{title:"KI-Kennzeichnung",selection:"{count} Bilder ausgew\xE4hlt",help:"Nur ausgew\xE4hlte Bilder werden ge\xE4ndert. Ordner und andere Dateien bleiben unver\xE4ndert. Die \xC4nderungen gelten f\xFCr die oben gew\xE4hlte Sprache.",status:"Kennzeichnung",position:"Position",theme:"Darstellung",unchanged:"Unver\xE4ndert lassen",apply:"Auf {count} Bilder anwenden",permission:"Zum \xC4ndern ist das Recht \u201EMedien bearbeiten\u201C erforderlich.",result:"{saved} Bilder gespeichert, {failed} fehlgeschlagen. Bei Fehlern die betroffenen Bilder pr\xFCfen und erneut ausw\xE4hlen.",error:"Die \xC4nderungen konnten nicht gespeichert werden. Bitte Berechtigungen und Verbindung pr\xFCfen."}}};var Ae={"mgd-ai-image-labels":{preview:{title:"AI image label preview",helpText:"The preview updates locally only. Save changes with the existing Shopware custom-field save action.",imageAlt:"Local preview of the selected image medium",missingImage:"No local preview is available for this image yet.",announcement:"Preview: status {status}, position {position}, appearance {theme}.",status:{none:"NO VISIBLE LABEL",generated:"AI GENERATED",partiallyGenerated:"AI PARTIALLY GENERATED",modified:"AI MODIFIED",deepfake:"AI DEEPFAKE"},position:{topLeft:"top left",topRight:"top right",bottomLeft:"bottom left",bottomRight:"bottom right"},theme:{auto:"automatic",light:"light",dark:"dark"}},philosophy:{label:"Our approach to AI imagery",preview:"Transparent information about how images are created and edited.",contentLabel:"Content",defaultContent:"<h2>Our approach to AI imagery</h2><p>We label images transparently when they were created or edited wholly or partly with artificial intelligence.</p><p>This helps you assess content consciously. The label changes neither product information nor your privacy.</p>"},settings:{title:"MGD AI Image Labels",description:"Create an unassigned Shopping Experiences layout containing your bilingual AI philosophy once.",cardTitle:"AI philosophy Shopping Experience",noPublishNotice:"This action publishes or assigns nothing. Review, edit and publish the layout consciously in Shopping Experiences afterwards.",action:"Prepare Shopping Experience",missingPermission:"This action requires permissions for system configuration, CMS pages, sections, blocks and elements.",successCreated:"The Shopping Experience was prepared safely.",successExisting:"The existing plugin-owned Shopping Experience was found.",error:"The Shopping Experience could not be prepared. Please check your permission and the system log.",openEditor:"Open in Shopping Experiences"},cms:{background:{label:"Labeled background image",preview:"Local background image with AI label",contentPlaceholder:"Shopping Experiences block content",fields:{media:"Image medium",minHeight:"Minimum height",horizontalPosition:"Horizontal image position",verticalPosition:"Vertical image position",decorative:"Image is purely decorative",fallbackColor:"Safe background colour",altText:"Alternative text",altTextHelp:"Briefly describe the image content or purpose. Leave this field empty only for explicitly decorative images."},validation:{imageOnly:"Please select an image medium only. Documents, videos and other files are not permitted.",missingAltText:"A non-decorative image is missing alternative text. Without a description, blind users cannot understand the image content."},options:{minHeight:{"240":"Compact (240 px)","320":"Standard (320 px)","480":"Large (480 px)","640":"Extra large (640 px)"},horizontalPosition:{left:"Left",center:"Centre",right:"Right"},verticalPosition:{top:"Top",center:"Centre",bottom:"Bottom"},fallbackColor:{"neutral-light":"Neutral light","neutral-dark":"Neutral dark",brand:"Blue"}}}},bulk:{title:"AI labels",selection:"{count} images selected",help:"Only selected images are changed. Folders and other files remain unchanged. Changes apply to the language selected above.",status:"Label",position:"Position",theme:"Appearance",unchanged:"Leave unchanged",apply:"Apply to {count} images",permission:"The media editing permission is required.",result:"{saved} images saved, {failed} failed. If errors occur, check the affected images and select them again.",error:"Changes could not be saved. Please check permissions and connection."}}};var Le=`{% block mgd_ai_media_preview %}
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
`;var bt=Object.freeze(["none","generated","partially-generated","modified","deepfake"]),vt=Object.freeze(["top-left","top-right","bottom-left","bottom-right"]),kt=Object.freeze(["auto","light","dark"]),xt=Object.freeze({"top-left":"is--top-left","top-right":"is--top-right","bottom-left":"is--bottom-left","bottom-right":"is--bottom-right"}),wt=Object.freeze({auto:"is--auto",light:"is--light",dark:"is--dark"}),_t=Object.freeze({none:"mgd-ai-image-labels.preview.status.none",generated:"mgd-ai-image-labels.preview.status.generated","partially-generated":"mgd-ai-image-labels.preview.status.partiallyGenerated",modified:"mgd-ai-image-labels.preview.status.modified",deepfake:"mgd-ai-image-labels.preview.status.deepfake"}),yt=Object.freeze({"top-left":"mgd-ai-image-labels.preview.position.topLeft","top-right":"mgd-ai-image-labels.preview.position.topRight","bottom-left":"mgd-ai-image-labels.preview.position.bottomLeft","bottom-right":"mgd-ai-image-labels.preview.position.bottomRight"}),St=Object.freeze({auto:"mgd-ai-image-labels.preview.theme.auto",light:"mgd-ai-image-labels.preview.theme.light",dark:"mgd-ai-image-labels.preview.theme.dark"});function re(n={}){let a=typeof n=="object"&&n!==null?n:{},g=bt.includes(a.status)?a.status:"none",h=vt.includes(a.position)?a.position:"bottom-right",f=kt.includes(a.theme)?a.theme:"auto";return{status:g,position:h,theme:f,visible:g!=="none"}}function Pe(n={}){let a=re(n);return{positionClass:xt[a.position],themeClass:wt[a.theme],labelSnippet:_t[a.status],positionSnippet:yt[a.position],themeSnippet:St[a.theme]}}Shopware.Component.register("mgd-ai-media-preview",{template:Le,props:{item:{type:Object,required:!0}},computed:{previewInput(){let n=this.item.customFields??{};return{status:n.mgd_ai_status,position:n.mgd_ai_position,theme:n.mgd_ai_theme}},previewState(){return re(this.previewInput)},previewPresentation(){return Pe(this.previewState)}}});var De=`{% block sw_media_quickinfo_custom_field_sets %}
    {% parent %}

    <mgd-ai-media-preview
        v-if="item.mediaType && item.mediaType.name === 'IMAGE'"
        :item="item"
    />
{% endblock %}
`;Shopware.Component.override("sw-media-quickinfo",{template:De});var Me=`<div class="mgd-ai-background-image" :class="presentationClasses">
    <img v-if="mediaSource" class="mgd-ai-background-image__media" :src="mediaSource" alt="">
    <div class="mgd-ai-background-image__content">
        {{ $tc('mgd-ai-image-labels.cms.background.contentPlaceholder') }}
    </div>
</div>
`;var E=Object.freeze({minHeight:Object.freeze(["240px","320px","480px","640px"]),horizontalPosition:Object.freeze(["left","center","right"]),verticalPosition:Object.freeze(["top","center","bottom"]),fallbackColor:Object.freeze(["neutral-light","neutral-dark","brand"])}),H=Object.freeze({minHeight:"320px",horizontalPosition:"center",verticalPosition:"center",fallbackColor:"neutral-light",decorative:!1,altText:""});function de(n){return n===!0}function N(n){return typeof n!="string"?"":[...n.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/giu,"").replace(/<[^>]*>/gu,"").replace(/[\u0000-\u001F\u007F]+/gu," ").trim()].slice(0,512).join("")}function Oe(n,a){let g=typeof a?.translated=="object"&&a.translated!==null?a.translated:{};for(let h of[n,g.alt,g.title]){let f=N(h);if(f!=="")return f}return""}function se(n){if(typeof n!="object"||n===null||typeof n.mimeType!="string"||!n.mimeType.startsWith("image/"))return!1;let a=n.mediaType;return typeof a=="object"&&a!==null&&typeof a.name=="string"&&a.name==="IMAGE"}function R(n,a,g){return typeof n=="string"&&a.includes(n)?n:g}function P(n={}){let a=typeof n=="object"&&n!==null?n:{};return{minHeight:R(a.minHeight,E.minHeight,H.minHeight),horizontalPosition:R(a.horizontalPosition,E.horizontalPosition,H.horizontalPosition),verticalPosition:R(a.verticalPosition,E.verticalPosition,H.verticalPosition),fallbackColor:R(a.fallbackColor,E.fallbackColor,H.fallbackColor),decorative:de(a.decorative),altText:N(a.altText)}}var{Mixin:Tt}=Shopware,Be={template:Me,mixins:[Tt.getByName("cms-element")],computed:{presentation(){return P({minHeight:this.element?.config?.minHeight?.value,horizontalPosition:this.element?.config?.horizontalPosition?.value,verticalPosition:this.element?.config?.verticalPosition?.value,fallbackColor:this.element?.config?.fallbackColor?.value,decorative:this.element?.config?.decorative?.value,altText:this.element?.config?.altText?.value})},presentationClasses(){return[`mgd-ai-background-image--height-${this.presentation.minHeight.replace("px","")}`,`mgd-ai-background-image--horizontal-${this.presentation.horizontalPosition}`,`mgd-ai-background-image--vertical-${this.presentation.verticalPosition}`,`mgd-ai-background-image--fallback-${this.presentation.fallbackColor}`]},mediaSource(){return this.element?.data?.media?.url??null}},created(){this.initElementConfig("mgd-ai-background-image"),this.initElementData("mgd-ai-background-image")}};var $e=`<div class="sw-cms-el-config-mgd-ai-background-image">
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
`;var{Mixin:It}=Shopware,je={template:$e,compatConfig:Shopware.compatConfig,inject:["repositoryFactory"],emits:["element-update"],mixins:[It.getByName("cms-element")],data(){return{mediaModalIsOpen:!1,selectionError:!1}},computed:{mediaRepository(){return this.repositoryFactory.create("media")},uploadTag(){return`mgd-ai-background-image-${this.element.id}`},previewSource(){return this.element?.data?.media??this.element?.config?.media?.value??null},minHeightOptions(){return this.options("minHeight",E.minHeight)},horizontalOptions(){return this.options("horizontalPosition",E.horizontalPosition)},verticalOptions(){return this.options("verticalPosition",E.verticalPosition)},fallbackOptions(){return this.options("fallbackColor",E.fallbackColor)},missingAltText(){return this.element?.config?.decorative?.value!==!0&&Oe(this.element?.config?.altText?.value,this.element?.data?.media)===""}},created(){this.initElementConfig("mgd-ai-background-image"),this.normalizeElementConfig()},methods:{options(n,a){return a.map(g=>({value:g,label:this.$tc(`mgd-ai-image-labels.cms.background.options.${n}.${g.replace("px","")}`)}))},normalizeElementConfig(){let n=P({minHeight:this.element.config.minHeight.value,horizontalPosition:this.element.config.horizontalPosition.value,verticalPosition:this.element.config.verticalPosition.value,fallbackColor:this.element.config.fallbackColor.value,decorative:this.element.config.decorative.value,altText:this.element.config.altText.value});for(let[a,g]of Object.entries(n))this.element.config[a].value=g},emitUpdate(){this.normalizeElementConfig(),this.$emit("element-update",this.element)},async onImageUpload({targetId:n}){let a=await this.mediaRepository.get(n,Shopware.Context.api);if(!se(a)){this.rejectMedia();return}this.setMedia(a)},onSelectionChanges(n){let a=Array.isArray(n)?n[0]:null;if(!a?.id||!se(a)){this.rejectMedia();return}this.setMedia(a)},setMedia(n){this.element.config.media.value=n.id,this.element.config.media.source="static",this.updateElementData(n),this.selectionError=!1,this.mediaModalIsOpen=!1,this.emitUpdate()},onImageRemove(){this.element.config.media.value=null,this.updateElementData(),this.selectionError=!1,this.emitUpdate()},rejectMedia(){this.selectionError=!0},onChangeDecorative(n){this.element.config.decorative.value=de(n),this.emitUpdate()},onChangeAltText(n){this.element.config.altText.value=N(n),this.emitUpdate()},updateElementData(n=null){let a=n===null?null:n.id;if(!this.element.data){this.isCompatEnabled("INSTANCE_SET")?this.$set(this.element,"data",{mediaId:a,media:n}):this.element.data={mediaId:a,media:n};return}this.isCompatEnabled("INSTANCE_SET")?(this.$set(this.element.data,"mediaId",a),this.$set(this.element.data,"media",n)):(this.element.data.mediaId=a,this.element.data.media=n)}}};var Ue=`<div class="mgd-ai-background-image-preview" :class="previewClass">
    <span>{{ $tc('mgd-ai-image-labels.cms.background.preview') }}</span>
</div>
`;var Fe={template:Ue,computed:{previewClass(){return`mgd-ai-background-image--height-${P().minHeight.replace("px","")}`}}};Shopware.Component.register("sw-cms-el-mgd-ai-background-image",Be);Shopware.Component.register("sw-cms-el-config-mgd-ai-background-image",je);Shopware.Component.register("sw-cms-el-preview-mgd-ai-background-image",Fe);Shopware.Service("cmsService").registerCmsElement({name:"mgd-ai-background-image",label:"mgd-ai-image-labels.cms.background.label",component:"sw-cms-el-mgd-ai-background-image",configComponent:"sw-cms-el-config-mgd-ai-background-image",previewComponent:"sw-cms-el-preview-mgd-ai-background-image",defaultConfig:{media:{source:"static",value:null,required:!0},minHeight:{source:"static",value:"320px"},horizontalPosition:{source:"static",value:"center"},verticalPosition:{source:"static",value:"center"},decorative:{source:"static",value:!1},fallbackColor:{source:"static",value:"neutral-light"},altText:{source:"static",value:""}}});var Ke=`{% block sw_cms_element_mgd_ai_philosophy %}
<section class="mgd-ai-philosophy-admin">
    <h3>{{ $tc('mgd-ai-image-labels.philosophy.label') }}</h3>
    <p>{{ plainContent || $tc('mgd-ai-image-labels.philosophy.preview') }}</p>
</section>
{% endblock %}
`;var He=Object.freeze({"de-DE":"<h2>Unser Umgang mit KI-Bildern</h2><p>Wir kennzeichnen Bilder transparent, wenn sie vollst\xE4ndig oder teilweise mit k\xFCnstlicher Intelligenz erstellt oder bearbeitet wurden.</p><p>So k\xF6nnen Sie Inhalte bewusst einordnen. Die Kennzeichnung ver\xE4ndert weder Produktinformationen noch Ihre Privatsph\xE4re.</p>","en-GB":"<h2>Our approach to AI imagery</h2><p>We label images transparently when they were created or edited wholly or partly with artificial intelligence.</p><p>This helps you assess content consciously. The label changes neither product information nor your privacy.</p>"});function le(n){try{let a=n()?.api?.languageId;return typeof a=="string"&&a.trim()!==""?a.trim():null}catch{return null}}function Pt(n){try{let a=n?.Store,g=a?.get;if(typeof g!="function")return null;let h=a.list;if(typeof h=="function"){let f=h.call(a);if(!Array.isArray(f)||!f.includes("context"))return null}return le(()=>g.call(a,"context"))}catch{return null}}function Dt(n=globalThis.Shopware){return Pt(n)??le(()=>n?.State?.get?.("context"))??le(()=>n?.Context)??null}function Mt(n){return typeof n?.locale?.code=="string"&&n.locale.code.trim()!==""?n.locale.code:"en-GB"}function Ot(n){let a=0;return{async load(g){let h=++a,f=null;try{f=typeof g=="string"&&g!==""?await n(g):null}catch{f=null}return h===a?Mt(f):null},cancel(){++a}}}var G={inject:["repositoryFactory"],data(){return{contentLocale:"en-GB",contentLanguageLocaleLoader:null}},computed:{contentLanguageId(){return Dt(Shopware)},languageRepository(){return this.repositoryFactory.create("language")}},watch:{contentLanguageId(n){this.refreshContentLocale(n)}},created(){this.contentLanguageLocaleLoader=Ot(async n=>{let a=new Shopware.Data.Criteria(1,1);return a.addAssociation("locale"),this.languageRepository.get(n,Shopware.Context.api,a)}),this.refreshContentLocale(this.contentLanguageId)},beforeDestroy(){this.contentLanguageLocaleLoader?.cancel()},beforeUnmount(){this.contentLanguageLocaleLoader?.cancel()},methods:{async refreshContentLocale(n){let a=await this.contentLanguageLocaleLoader.load(n);a!==null&&(this.contentLocale=a)}}};function W(n,a){return typeof n=="string"&&n.trim()!==""?n:typeof a=="string"&&/^de(?:[-_]|$)/i.test(a.trim())?He["de-DE"]:He["en-GB"]}var{Mixin:Bt}=Shopware,Re={template:Ke,mixins:[Bt.getByName("cms-element"),G],computed:{plainContent(){return W(this.element?.config?.content?.value,this.contentLocale).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()}},created(){this.initElementConfig("mgd-ai-philosophy")}};var Ne=`{% block sw_cms_element_config_mgd_ai_philosophy %}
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
`;var{Mixin:jt}=Shopware,Ge={template:Ne,compatConfig:Shopware.compatConfig,emits:["element-update"],mixins:[jt.getByName("cms-element"),G],computed:{resolvedContent(){return W(this.element?.config?.content?.value,this.contentLocale)}},created(){this.initElementConfig("mgd-ai-philosophy")},methods:{onInput(n){this.element.config.content.value=typeof n=="string"?n:"",this.$emit("element-update",this.element)}}};var We=`{% block sw_cms_element_preview_mgd_ai_philosophy %}
<div class="sw-cms-el-preview-mgd-ai-philosophy">
    <strong>{{ $tc('mgd-ai-image-labels.philosophy.label') }}</strong>
    <p>{{ $tc('mgd-ai-image-labels.philosophy.preview') }}</p>
</div>
{% endblock %}
`;var qe={template:We};Shopware.Component.register("sw-cms-el-mgd-ai-philosophy",Re);Shopware.Component.register("sw-cms-el-config-mgd-ai-philosophy",Ge);Shopware.Component.register("sw-cms-el-preview-mgd-ai-philosophy",qe);Shopware.Service("cmsService").registerCmsElement({name:"mgd-ai-philosophy",label:"mgd-ai-image-labels.philosophy.label",component:"sw-cms-el-mgd-ai-philosophy",configComponent:"sw-cms-el-config-mgd-ai-philosophy",previewComponent:"sw-cms-el-preview-mgd-ai-philosophy",defaultConfig:{content:{source:"static",value:null}}});var Ve=`{% block mgd_ai_settings_index %}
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
`;var Kt="/_action/mgd-ai-image-labels/philosophy-page",ce="Authentifizierter Administrationszugriff ist nicht verf\xFCgbar.",Ht="Die Philosophie-Seite konnte nicht vorbereitet werden.";async function Ze(n,a){if(typeof n?.post!="function"||typeof a?.getBasicHeaders!="function")throw new TypeError(ce);let g;try{g=a.getBasicHeaders()}catch{throw new TypeError(ce)}if(g===null||typeof g!="object"||Array.isArray(g))throw new TypeError(ce);try{return await n.post(Kt,{},{headers:g})}catch{throw new Error(Ht)}}var{Mixin:Rt}=Shopware,Nt=/^[0-9a-f]{32}$/i;Shopware.Component.register("mgd-ai-settings-index",{template:Ve,inject:["acl","systemConfigApiService"],mixins:[Rt.getByName("notification")],data(){return{isLoading:!1,cmsPageId:null}},computed:{canPrepare(){return["system_config:update","cms_page:create","cms_section:create","cms_block:create","cms_slot:create"].every(n=>this.acl.can(n))},cmsPageRoute(){return this.cmsPageId?{name:"sw.cms.detail",params:{id:this.cmsPageId}}:null}},methods:{async preparePage(){if(!(!this.canPrepare||this.isLoading)){this.isLoading=!0,this.cmsPageId=null;try{let n=Shopware.Application.getContainer("init").httpClient,a=await Ze(n,this.systemConfigApiService),g=a?.data?.cmsPageId;if(typeof a?.data?.created!="boolean"||typeof g!="string"||!Nt.test(g))throw new TypeError("Unerwartete Antwortstruktur");this.cmsPageId=g,this.createNotificationSuccess({message:this.$tc(a.data.created?"mgd-ai-image-labels.settings.successCreated":"mgd-ai-image-labels.settings.successExisting")})}catch{this.createNotificationError({message:this.$tc("mgd-ai-image-labels.settings.error")})}finally{this.isLoading=!1}}}}});Shopware.Module.register("mgd-ai-settings",{type:"plugin",name:"MGD AI Image Labels",title:"mgd-ai-image-labels.settings.title",description:"mgd-ai-image-labels.settings.description",color:"#0870ff",icon:"regular-sparkles",routes:{index:{component:"mgd-ai-settings-index",path:"index",meta:{parentPath:"sw.settings.index",privilege:"system_config:update"}}},settingsItem:{group:"plugins",to:"mgd.ai.settings.index",icon:"regular-sparkles",privilege:"system_config:update"}});(function(n){"use strict";var a="mgd-ai-kennzeichnung-shopware",g="mgd-kit-"+a,h="/_action/mgd-kit/"+a,f=g+"-style",q=["https://theme.michael-gahn.de/","https://github.com/MichaelGahnDESIGN/"],B=["system.plugin_maintain","system.plugin_upload"],$=/^[a-f0-9]{32}\.webp$/,j=/^data:image\/webp;base64,[A-Za-z0-9+\/]+={0,2}$/,C=/^#[0-9a-fA-F]{6}$/,T=`/* Farben ueber MGD-Tokens (Kit 1.21) mit alter Farbe als Ersatz > hell/dunkel in .mgd-ui */
/* Weitere Plugins JTL + Shopware - Kopie aus Platform/WordPress/assets/kit-catalog.css, gleiche Klassen  */
/* hell, keine fremden Schriften/Bilder. Shopware kriegt die Datei beim Bauen in mgd-kit.js reinkopiert */
.mgd-kit-catalog {
  --ink: var(--mgd-ui-heading, #25262a);
  --muted: var(--mgd-ui-text-muted, #5a5452);
  --line: var(--mgd-ui-border, #dedad8);
  --paper: var(--mgd-ui-surface, #f6f5f4);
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
  outline: 3px solid var(--mgd-ui-focus, var(--focus)) !important; /* Fokusrahmen aus Tokens, dunkelrot war im Dunkeln 2,5:1 */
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
  /* Hero wie Kopf: Anthrazit zu r\xF6tlich, nix gr\xFCnes mehr */
  background: var(--mgd-ui-brand-ink, #25262a);
  background: linear-gradient(135deg, var(--mgd-ui-brand-ink, #25262a) 0%, var(--mgd-ui-brand-ink-2, #2d2a2d) 60%, var(--mgd-ui-brand-ink-3, #3b2629) 100%);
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
  font-size: 13px;
  font-weight: 600;
  color: #e6dcd8;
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
  color: #ddd5d2;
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
  color: #e0d6d2;
  font-size: 11px;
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
  border: 1px solid var(--mgd-ui-border-strong, #aaa3a0); /* kein farbiger Streifen links */
  background: var(--mgd-ui-bg, #fff);
  padding: 14px 18px;
  border-radius: 10px;
  color: var(--ink);
}
/* Suche + Filter */
.mgd-kit-catalog__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  background: var(--mgd-ui-bg, #fff);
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
  color: var(--mgd-ui-text-muted, #615a57); /* Lupe, im Dunkeln war 2,8:1 */
}
.mgd-kit-catalog .mgd-kit-catalog__search input {
  width: 100%;
  max-width: none;
  height: 46px;
  min-height: 46px;
  border: 1px solid #9a928f;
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
  border: 1px solid #9a928f;
  border-radius: 7px;
  height: 46px;
  min-height: 46px;
  max-width: 190px;
  padding-left: 12px;
  font-size: 12px;
  color: var(--ink);
  background-color: var(--mgd-ui-bg, #fff);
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
  color: var(--mgd-ui-bg, #fff);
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
  --mgd-kit-cat-accent: #8c8582; /* neutral statt gr\xFCn, Plugins bringen eigene Farbe */
  --wash: color-mix(in srgb, var(--mgd-kit-cat-accent) 22%, #fff);
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--mgd-ui-bg, #fff);
  border: 1px solid var(--mgd-ui-border, #dedad8);
  border-radius: 13px;
  overflow: hidden;
  box-shadow: 0 3px 9px #1f1a1b10;
  transition: box-shadow 0.18s, border-color 0.18s;
}
.mgd-kit-catalog__card:hover {
  box-shadow: 0 10px 24px #1f1a1b15;
  border-color: var(--mgd-ui-border-strong, #aaa3a0);
}
/* ohne Bild nur Farbfl\xE4che aus accent */
.mgd-kit-catalog__card-art {
  position: relative;
  background: #ebe7e5;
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
  box-shadow: 0 0 0 4px #ffffffb3, 0 10px 24px #1f1a1b40;
}
/* deckende Schilder, Text bleibt auf jedem Bild lesbar */
.mgd-kit-catalog__category,
.mgd-kit-catalog__version {
  z-index: 2;
  background: var(--mgd-ui-bg, #fff);
  border: 1px solid var(--mgd-ui-border, #e8e5e4);
  border-radius: 5px;
  padding: 4px 7px;
  line-height: 1.4;
  color: var(--ink);
}
.mgd-kit-catalog__category {
  position: absolute;
  top: 13px;
  left: 17px;
  font-size: 12px;
  font-weight: 600;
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
  color: var(--mgd-ui-success, #2c5a45);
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
  color: var(--mgd-ui-text-muted, #4f4947);
  background: var(--mgd-ui-surface-2, #efedec);
  padding: 4px 8px;
  border-radius: 4px;
}
.mgd-kit-catalog__status--installed { background: var(--mgd-ui-success-bg, #e7f1e8); color: var(--mgd-ui-success, #24543a); }
.mgd-kit-catalog__status--update { background: var(--mgd-ui-warning-bg, #fff1cb); color: var(--mgd-ui-warning, #5e4200); }
.mgd-kit-catalog__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid var(--mgd-ui-border, #e8e5e4);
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
  color: var(--mgd-ui-bg, #fff) !important;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
  max-width: 100%;
  text-align: center;
}
.mgd-kit-catalog .mgd-kit-catalog__button:hover {
  background: var(--mgd-ui-text, #2d2a2d);
  border-color: var(--mgd-ui-text, #2d2a2d);
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet {
  color: var(--ink) !important;
  background: var(--mgd-ui-surface, #f6f5f4);
  border-color: #bfb8b5;
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet:hover {
  background: var(--mgd-ui-surface-2, #ebe8e7);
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
  background: var(--mgd-ui-bg, #fff);
  border: 1px dashed #b0a8a5;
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
  background: var(--mgd-ui-bg, #fff);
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
  font-size: 13px;
  color: var(--muted);
}
.mgd-kit-catalog .mgd-kit-catalog__dialog-header button {
  width: 44px;
  height: 44px;
  justify-content: center;
  background: var(--mgd-ui-surface-2, #efedec);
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
  .mgd-kit-catalog .mgd-kit-catalog__eyebrow { font-size: 12px; }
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
.mgd-kit-catalog__tags-title{font-size:12px;font-weight:700;opacity:.8;margin-right:4px}
.mgd-kit-catalog__tags button{min-height:30px;padding:0 12px;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer;opacity:.85}
.mgd-kit-catalog__tags button[aria-pressed="true"]{background:var(--mgd-kit-cat-accent,#25262a);border-color:var(--mgd-kit-cat-accent,#25262a);color:#fff;opacity:1}
.mgd-kit-catalog__tags button:focus-visible{outline:3px solid #2271b1;outline-offset:2px}
.mgd-kit-catalog__tags .mgd-kit-catalog__tags-reset{border-style:dashed}
`,z=`/* AUTOMATISCH ERZEUGT aus design/tokens.json (php bin/build-tokens.php). Nicht von Hand \xE4ndern. */
/* MGD Design-Tokens f\xFCr Plugins + Themes, siehe docs/DESIGN-KONZEPT.md */
.mgd-ui {
  --mgd-ui-font-sans: Roboto, system-ui, Helvetica, Arial, sans-serif;
  --mgd-ui-text-xs: 0.75rem;
  --mgd-ui-text-sm: 0.875rem;
  --mgd-ui-text-md: 1rem;
  --mgd-ui-text-lg: 1.125rem;
  --mgd-ui-text-xl: 1.375rem;
  --mgd-ui-text-2xl: 1.75rem;
  --mgd-ui-text-3xl: 2.25rem;
  --mgd-ui-text-4xl: 3rem;
  --mgd-ui-space-1: 0.25rem;
  --mgd-ui-space-2: 0.5rem;
  --mgd-ui-space-3: 0.75rem;
  --mgd-ui-space-4: 1rem;
  --mgd-ui-space-5: 1.5rem;
  --mgd-ui-space-6: 2rem;
  --mgd-ui-space-7: 3rem;
  --mgd-ui-space-8: 4.5rem;
  --mgd-ui-radius-sm: 6px;
  --mgd-ui-radius-md: 10px;
  --mgd-ui-radius-lg: 14px;
  --mgd-ui-radius-pill: 999px;
  --mgd-ui-brand-ink: #25262a;
  --mgd-ui-brand-ink-2: #2d2a2d;
  --mgd-ui-brand-ink-3: #3b2629;
  --mgd-ui-brand-gold: #d6c49a;
  --mgd-ui-brand-gold-hover: #e6d6ae;
  --mgd-ui-brand-on-gold: #25262a;
}

.mgd-ui,
.mgd-ui[data-mgd-theme="light"] {
  color-scheme: light;
  --mgd-ui-bg: #ffffff;
  --mgd-ui-surface: #f7f7f7;
  --mgd-ui-surface-2: #f3f3f3;
  --mgd-ui-border: #e3e3e3;
  --mgd-ui-border-strong: #8a8a8a;
  --mgd-ui-text: #4e4d4d;
  --mgd-ui-text-muted: #5c5c5c;
  --mgd-ui-text-subtle: #6b6b6b;
  --mgd-ui-heading: #2b2b2b;
  --mgd-ui-focus: #2b2b2b;
  --mgd-ui-focus-ring: #ffcc00;
  --mgd-ui-success: #1b6b3a;
  --mgd-ui-success-bg: #e4f4e9;
  --mgd-ui-success-border: #9fd3b0;
  --mgd-ui-warning: #8a5300;
  --mgd-ui-warning-bg: #fdf0d5;
  --mgd-ui-warning-border: #e6c37a;
  --mgd-ui-danger: #b42318;
  --mgd-ui-danger-bg: #fde8e6;
  --mgd-ui-danger-border: #f0a9a2;
  --mgd-ui-info: #1d4f91;
  --mgd-ui-info-bg: #e5eefb;
  --mgd-ui-info-border: #a7c3ec;
  --mgd-ui-shadow-sm: 0 2px 5px rgba(0,0,0,.1);
  --mgd-ui-shadow-md: 0 2px 8px rgba(0,0,0,.12);
  --mgd-ui-accent: #ce1517;
  --mgd-ui-accent-hover: #e2003c;
  --mgd-ui-on-accent: #ffffff;
  --mgd-ui-accent-subtle: #fdeaea;
  --mgd-ui-accent-text: #ce1517;
}

@media (prefers-color-scheme: dark) {
  .mgd-ui:not([data-mgd-theme="light"]) {
    color-scheme: dark;
    --mgd-ui-bg: #111214;
    --mgd-ui-surface: #1a1b1e;
    --mgd-ui-surface-2: #232428;
    --mgd-ui-border: #32343a;
    --mgd-ui-border-strong: #7d8088;
    --mgd-ui-text: #e6e6e6;
    --mgd-ui-text-muted: #b0b0b6;
    --mgd-ui-text-subtle: #9a9aa0;
    --mgd-ui-heading: #f5f5f5;
    --mgd-ui-focus: #ffffff;
    --mgd-ui-focus-ring: #ffcc00;
    --mgd-ui-success: #6fd391;
    --mgd-ui-success-bg: #10261a;
    --mgd-ui-success-border: #235c3a;
    --mgd-ui-warning: #f0b955;
    --mgd-ui-warning-bg: #2a1f09;
    --mgd-ui-warning-border: #6b4d12;
    --mgd-ui-danger: #ff8a7f;
    --mgd-ui-danger-bg: #2d1210;
    --mgd-ui-danger-border: #7a2a24;
    --mgd-ui-info: #8db8f5;
    --mgd-ui-info-bg: #0f1d33;
    --mgd-ui-info-border: #2a4a7a;
    --mgd-ui-shadow-sm: 0 2px 5px rgba(0,0,0,.4);
    --mgd-ui-shadow-md: 0 2px 8px rgba(0,0,0,.5);
    --mgd-ui-accent: #ff6b6e;
    --mgd-ui-accent-hover: #ff8588;
    --mgd-ui-on-accent: #1a0508;
    --mgd-ui-accent-subtle: #2e1416;
    --mgd-ui-accent-text: #ff8a8d;
  }
}

.mgd-ui[data-mgd-theme="dark"] {
  color-scheme: dark;
  --mgd-ui-bg: #111214;
  --mgd-ui-surface: #1a1b1e;
  --mgd-ui-surface-2: #232428;
  --mgd-ui-border: #32343a;
  --mgd-ui-border-strong: #7d8088;
  --mgd-ui-text: #e6e6e6;
  --mgd-ui-text-muted: #b0b0b6;
  --mgd-ui-text-subtle: #9a9aa0;
  --mgd-ui-heading: #f5f5f5;
  --mgd-ui-focus: #ffffff;
  --mgd-ui-focus-ring: #ffcc00;
  --mgd-ui-success: #6fd391;
  --mgd-ui-success-bg: #10261a;
  --mgd-ui-success-border: #235c3a;
  --mgd-ui-warning: #f0b955;
  --mgd-ui-warning-bg: #2a1f09;
  --mgd-ui-warning-border: #6b4d12;
  --mgd-ui-danger: #ff8a7f;
  --mgd-ui-danger-bg: #2d1210;
  --mgd-ui-danger-border: #7a2a24;
  --mgd-ui-info: #8db8f5;
  --mgd-ui-info-bg: #0f1d33;
  --mgd-ui-info-border: #2a4a7a;
  --mgd-ui-shadow-sm: 0 2px 5px rgba(0,0,0,.4);
  --mgd-ui-shadow-md: 0 2px 8px rgba(0,0,0,.5);
  --mgd-ui-accent: #ff6b6e;
  --mgd-ui-accent-hover: #ff8588;
  --mgd-ui-on-accent: #1a0508;
  --mgd-ui-accent-subtle: #2e1416;
  --mgd-ui-accent-text: #ff8a8d;
}

/* MGD Design-Bausteine fuer alle Plugins + Themes (Kit 1.21), Werte nur aus mgd-tokens.css, Doku > docs/DESIGN-KONZEPT.md */
/* alles steckt in .mgd-ui, fremdes Admin-CSS bleibt in Ruhe */
.mgd-ui {
  font-family: var(--mgd-ui-font-sans);
  color: var(--mgd-ui-text);
}
.mgd-ui *, .mgd-ui *::before, .mgd-ui *::after { box-sizing: border-box; }
.mgd-ui h1, .mgd-ui h2, .mgd-ui h3 { color: var(--mgd-ui-heading); }
.mgd-ui a:not([class*="btn"]):not(.button) { color: var(--mgd-ui-info); }
.mgd-ui :focus-visible { outline: 2px solid var(--mgd-ui-focus); outline-offset: 2px; box-shadow: 0 0 0 4px var(--mgd-ui-focus-ring); }

/* alte Kit-Variablen (kit-admin.css WP, kit-jtl.css JTL) zeigen in .mgd-ui auf die neuen Tokens > alte Regeln koennen hell+dunkel */
.mgd-ui.mgd-kit-dash, .mgd-ui .mgd-kit-dash, .mgd-ui.mgd-kit-jtl, .mgd-ui .mgd-kit-jtl {
  --mgd-bg: var(--mgd-ui-surface);
  --mgd-card: var(--mgd-ui-bg);
  --mgd-text: var(--mgd-ui-text);
  --mgd-muted: var(--mgd-ui-text-muted);
  --mgd-line: var(--mgd-ui-border);
  --mgd-accent: var(--mgd-ui-accent);
  --mgd-accent-text: var(--mgd-ui-on-accent);
  --mgd-on-accent: var(--mgd-ui-on-accent); /* Speichern mit Fokus im Dunkeln (Befund H3) */
  --mgd-accent-hover: var(--mgd-ui-accent-hover); /* eigene Primaerfarbe auch unter der Maus (N1) */
  --mgd-accent-line: var(--mgd-tools-link, var(--mgd-ui-accent)); /* zweiter Knopf, eigene Farbe im Dunkeln war 3:1 */
  --mgd-on-accent-hover: var(--mgd-ui-on-accent);
  --mgd-focus: var(--mgd-ui-focus);
  --mgd-warn-bg: var(--mgd-ui-warning-bg);
}
.mgd-ui.mgd-kit-dash, .mgd-ui.mgd-kit-jtl { border-radius: 18px; }
.mgd-ui .mgd-ui-acc__sub, .mgd-ui .mgd-ui-hint { color: var(--mgd-ui-text-muted); }
.mgd-ui .mgd-ui-wait { color: var(--mgd-ui-warning); }

/* Links im Dunkeln immer Info-Farbe (Accent.php rechnet die Linkfarbe nur fuer weissen Grund, Befund D7) */
.mgd-ui[data-mgd-theme="dark"] a:not(.button):not(.mgd-kit-catalog__button):not(.mgd-ui-btn) { color: var(--mgd-ui-info); }
@media (prefers-color-scheme: dark) {
  .mgd-ui:not([data-mgd-theme="light"]) a:not(.button):not(.mgd-kit-catalog__button):not(.mgd-ui-btn) { color: var(--mgd-ui-info); }
}

/* Glass-Effekt Kopf, dezent Anthrazit zu r\xF6tlich + Gold (Marke), egal ob hell oder dunkel */
.mgd-ui-head {
  display: flex; align-items: center; gap: var(--mgd-ui-space-4); flex-wrap: wrap;
  margin: var(--mgd-ui-space-4) 0 var(--mgd-ui-space-5); padding: var(--mgd-ui-space-5) var(--mgd-ui-space-5);
  background: linear-gradient(135deg, var(--mgd-ui-brand-ink) 0%, var(--mgd-ui-brand-ink-2) 60%, var(--mgd-ui-brand-ink-3) 100%);
  border-radius: 16px; color: #f5f1f0; box-shadow: var(--mgd-ui-shadow-md);
}
.mgd-ui-head h1 { margin: 0; padding: 0; font-size: var(--mgd-ui-text-xl); line-height: 1.25; font-weight: 650; color: #fff; }
.mgd-ui-head__text { flex: 1; min-width: 12rem; }
.mgd-ui-head__text p { margin: var(--mgd-ui-space-1) 0 0; color: #ddd5d2; font-size: var(--mgd-ui-text-sm); }
.mgd-ui-head__actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--mgd-ui-space-3); }
.mgd-ui-head__actions form { margin: 0; }

/* Umschalter Automatisch / Hell / Dunkel */
.mgd-ui-mode { display: inline-flex; padding: 3px; gap: 2px; border-radius: var(--mgd-ui-radius-pill); background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.18); }
.mgd-ui-mode button { appearance: none; border: 0; margin: 0; cursor: pointer; padding: 6px 14px; min-height: 44px; border-radius: var(--mgd-ui-radius-pill); background: transparent; color: #f5f1f0; font: 600 var(--mgd-ui-text-xs)/1 var(--mgd-ui-font-sans); }
.mgd-ui-mode button[aria-pressed="true"] { background: var(--mgd-ui-brand-gold); color: var(--mgd-ui-brand-on-gold); }
.mgd-ui-mode button:hover { background: rgba(255,255,255,.08); color: #fff; } /* heller Hover war nur 4,3:1 */
.mgd-ui-mode button[aria-pressed="true"]:hover { background: var(--mgd-ui-brand-gold-hover); color: var(--mgd-ui-brand-on-gold); } /* aktiver Knopf blieb weiss auf Gold */

/* Karte */
.mgd-ui-card {
  background: var(--mgd-ui-bg); color: var(--mgd-ui-text);
  border: 1px solid var(--mgd-ui-border); border-radius: 16px;
  padding: var(--mgd-ui-space-5); margin: 0 0 var(--mgd-ui-space-5); box-shadow: var(--mgd-ui-shadow-sm);
}
.mgd-ui-card > h2:first-child, .mgd-ui-card__title { margin: 0 0 var(--mgd-ui-space-3); font-size: var(--mgd-ui-text-lg); }

/* Basic_BTN, Hauptknopf rot, zweiter Knopf ruhig, Gold nur im Kopf */
.mgd-ui .mgd-ui-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--mgd-ui-space-2);
  min-height: 44px; padding: 0 var(--mgd-ui-space-5); margin: 0;
  border-radius: var(--mgd-ui-radius-md); border: 1px solid var(--mgd-ui-border-strong);
  background: var(--mgd-ui-bg); color: var(--mgd-ui-heading); text-decoration: none; cursor: pointer;
  font: 600 var(--mgd-ui-text-sm)/1.2 var(--mgd-ui-font-sans); box-shadow: none; text-shadow: none;
}
.mgd-ui .mgd-ui-btn:hover { border-color: var(--mgd-ui-heading); color: var(--mgd-ui-heading); background: var(--mgd-ui-surface); }
.mgd-ui .mgd-ui-btn--primary { background: var(--mgd-ui-accent); border-color: var(--mgd-ui-accent); color: var(--mgd-ui-on-accent); font-size: var(--mgd-ui-text-md); }
.mgd-ui .mgd-ui-btn--primary:hover { background: var(--mgd-ui-accent-hover); border-color: var(--mgd-ui-accent-hover); color: var(--mgd-ui-on-accent); }
.mgd-ui .mgd-ui-btn--gold { background: var(--mgd-ui-brand-gold); border-color: var(--mgd-ui-brand-gold); color: var(--mgd-ui-brand-on-gold); }
.mgd-ui .mgd-ui-btn--gold:hover { background: var(--mgd-ui-brand-gold-hover); border-color: var(--mgd-ui-brand-gold-hover); color: var(--mgd-ui-brand-on-gold); }

/* Status-Schild, ohne Punkt davor */
.mgd-ui-pill { display: inline-flex; align-items: center; gap: 6px; padding: 3px 12px; border-radius: var(--mgd-ui-radius-pill); font: 650 var(--mgd-ui-text-xs)/1.6 var(--mgd-ui-font-sans); white-space: nowrap; background: var(--mgd-ui-surface-2); color: var(--mgd-ui-text-muted); }
.mgd-ui-pill--ok { background: var(--mgd-ui-success-bg); color: var(--mgd-ui-success); }
.mgd-ui-pill--warn { background: var(--mgd-ui-warning-bg); color: var(--mgd-ui-warning); }
.mgd-ui-pill--danger { background: var(--mgd-ui-danger-bg); color: var(--mgd-ui-danger); }
.mgd-ui-pill--accent { background: var(--mgd-ui-accent-subtle); color: var(--mgd-ui-accent-text); }
.mgd-ui-pill--info { background: var(--mgd-ui-info-bg); color: var(--mgd-ui-info); }

/* Konto-Karte, gleich fuer WP, Shopware, JTL */
.mgd-ui-acc { display: flex; gap: var(--mgd-ui-space-5); align-items: flex-start; } /* kein farbiger Rand links, Status zeigt Icon + Schild */
.mgd-ui-acc__icon { flex: 0 0 52px; width: 52px; height: 52px; border-radius: var(--mgd-ui-radius-lg); display: grid; place-items: center; background: var(--mgd-ui-accent-subtle); color: var(--mgd-ui-accent-text); }
.mgd-ui-acc--connected .mgd-ui-acc__icon { background: var(--mgd-ui-success-bg); color: var(--mgd-ui-success); }
.mgd-ui-acc--off .mgd-ui-acc__icon, .mgd-ui-acc--none .mgd-ui-acc__icon { background: var(--mgd-ui-surface-2); color: var(--mgd-ui-text-muted); }
.mgd-ui-acc__body { flex: 1; min-width: 0; }
.mgd-ui-acc__top { display: flex; flex-wrap: wrap; align-items: center; gap: var(--mgd-ui-space-3); }
.mgd-ui-acc__top h2 { margin: 0; font-size: var(--mgd-ui-text-lg); }
.mgd-ui-acc__lead { margin: var(--mgd-ui-space-3) 0 0; font-size: var(--mgd-ui-text-md); line-height: 1.55; max-width: 70ch; }
.mgd-ui-acc__sub, .mgd-ui-hint { margin: var(--mgd-ui-space-2) 0 0; color: var(--mgd-ui-text-muted); font-size: var(--mgd-ui-text-sm); }
.mgd-ui-actions { display: flex; flex-wrap: wrap; gap: var(--mgd-ui-space-3); align-items: center; margin-top: var(--mgd-ui-space-4); }
.mgd-ui-actions form { margin: 0; display: inline; }
.mgd-ui-wait { margin: var(--mgd-ui-space-4) 0 0; padding: var(--mgd-ui-space-3) var(--mgd-ui-space-4); border-radius: var(--mgd-ui-radius-md); background: var(--mgd-ui-warning-bg); color: var(--mgd-ui-warning); font-size: var(--mgd-ui-text-sm); }

/* Tabelle, Handy = Karten (data-label) */
.mgd-ui-table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: var(--mgd-ui-text-sm); color: var(--mgd-ui-text); }
.mgd-ui-table th, .mgd-ui-table td { padding: 13px 12px; text-align: left; vertical-align: middle; border-top: 1px solid var(--mgd-ui-border); }
.mgd-ui-table thead th { border-top: 0; color: var(--mgd-ui-text-muted); font-weight: 600; font-size: var(--mgd-ui-text-sm); white-space: nowrap; background: var(--mgd-ui-surface); }
.mgd-ui-table thead th:first-child { border-radius: var(--mgd-ui-radius-md) 0 0 var(--mgd-ui-radius-md); }
.mgd-ui-table thead th:last-child { border-radius: 0 var(--mgd-ui-radius-md) var(--mgd-ui-radius-md) 0; }
.mgd-ui-table tbody tr:hover { background: var(--mgd-ui-surface); }

@media (max-width: 782px) {
  .mgd-ui-head { padding: var(--mgd-ui-space-4); }
  .mgd-ui-head__actions { width: 100%; }
  .mgd-ui-acc { flex-direction: column; gap: var(--mgd-ui-space-3); }
  .mgd-ui-actions { flex-direction: column; align-items: stretch; }
  .mgd-ui-actions .mgd-ui-btn, .mgd-ui-actions form .mgd-ui-btn { width: 100%; }
  .mgd-ui-table thead { display: none; }
  .mgd-ui-table, .mgd-ui-table tbody, .mgd-ui-table tr, .mgd-ui-table th, .mgd-ui-table td { display: block; width: auto; }
  .mgd-ui-table tr { padding: var(--mgd-ui-space-3) 0; border-top: 1px solid var(--mgd-ui-border); }
  .mgd-ui-table th, .mgd-ui-table td { border: 0; padding: 3px 0; }
  .mgd-ui-table td::before { content: attr(data-label) ": "; font-weight: 600; color: var(--mgd-ui-text-muted); }
}
@media (prefers-reduced-motion: reduce) { .mgd-ui * { transition: none !important; animation: none !important; } }
`,ge={finishMissing:"Die neuen Dateien sind eingespielt. Bitte klicke unter Erweiterungen bei diesem Plugin auf Aktualisieren."},Xe=[".mgd-kit-sw p{margin:0 0 10px;line-height:1.5}",".mgd-kit-sw .mgd-kit-note{padding:12px;border:1px solid var(--mgd-ui-warning,#b45309);border-radius:10px;background:var(--mgd-ui-warning-bg,#fffbeb);color:var(--mgd-ui-text,#1f2d3d)}",".mgd-kit-sw .mgd-kit-error{padding:12px;border:1px solid var(--mgd-ui-danger,#b91c1c);border-radius:10px;background:var(--mgd-ui-danger-bg,#fef2f2);color:var(--mgd-ui-text,#1f2d3d)}",".mgd-kit-sw .mgd-kit-ok{padding:12px;border:1px solid var(--mgd-ui-success,#15803d);border-radius:10px;background:var(--mgd-ui-success-bg,#f0fdf4);color:var(--mgd-ui-text,#1f2d3d)}",".mgd-kit-sw ol{margin:0 0 10px 20px}",".mgd-kit-sw .mgd-kit-small{font-size:13px;color:#3d4c5c}",".mgd-kit-sw label{display:block;margin:0 0 6px;font-weight:600}",".mgd-kit-sw input[type=password]{width:100%;max-width:420px;min-height:44px;padding:8px;border:1px solid #6b7c8d;border-radius:4px}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon{display:block;width:94px;height:94px;overflow:hidden}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon>*{display:block;width:100%;height:100%}",".mgd-kit-sw a:focus-visible,.mgd-kit-sw input:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}"].join("");(function(){var e="mgd-mode";function i(){try{var m=localStorage.getItem(e);return m==="light"||m==="dark"?m:"auto"}catch{return"auto"}}function r(m){for(var p=document.querySelectorAll(".mgd-ui"),w=0;w<p.length;w++)m==="auto"?p[w].removeAttribute("data-mgd-theme"):p[w].setAttribute("data-mgd-theme",m);for(var L=document.querySelectorAll("[data-mgd-mode]"),I=0;I<L.length;I++)L[I].setAttribute("aria-pressed",L[I].getAttribute("data-mgd-mode")===m?"true":"false")}function c(m){try{m==="auto"?localStorage.removeItem(e):localStorage.setItem(e,m)}catch{}r(m)}document.addEventListener("click",function(m){var p=m.target&&m.target.closest?m.target.closest("[data-mgd-mode]"):null;p&&(m.preventDefault(),c(p.getAttribute("data-mgd-mode")))}),window.mgdMode={apply:function(){r(i())},set:c,get:i},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){r(i())}):r(i())})();var Ye=['<sw-page class="mgd-kit-sw">',"  <template #smart-bar-header><h2>{{ title }}</h2></template>","  <template #content>","    <sw-card-view>",'      <p v-if="isLoading" role="status">Wird geladen \u2026</p>','      <p v-else-if="loadError" class="mgd-kit-error" role="alert">Die Seite konnte gerade nicht geladen werden. Bitte lade sie neu.</p>',"      <template v-else>",'        <div class="mgd-ui mgd-kit-sw-ui">','          <header class="mgd-ui-head"><div class="mgd-ui-head__text"><h1>{{ title }}</h1><p>Updates, Konto und Einstellungen</p></div>','            <div class="mgd-ui-head__actions"><div class="mgd-ui-mode" role="group" aria-label="Darstellung"><button type="button" data-mgd-mode="auto" aria-pressed="true">Automatisch</button><button type="button" data-mgd-mode="light" aria-pressed="false">Hell</button><button type="button" data-mgd-mode="dark" aria-pressed="false">Dunkel</button></div></div>',"          </header>",`          <section v-if="account" :class="['mgd-ui-card', 'mgd-ui-acc', 'mgd-ui-acc--' + accState]" aria-labelledby="mgd-kit-sw-acc">`,'            <div class="mgd-ui-acc__icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg></div>','            <div class="mgd-ui-acc__body">','              <div class="mgd-ui-acc__top"><h2 id="mgd-kit-sw-acc">{{ accountTexts.title || "Konto" }}</h2><span :class="pillClass">{{ pillText }}</span></div>',`              <template v-if="accState === 'connected'">`,'                <p class="mgd-ui-acc__lead">{{ accountTexts.connected }} <strong>{{ account.name }}</strong></p>','                <p class="mgd-ui-acc__sub">{{ accountTexts.leadConnected }}</p>',`                <div class="mgd-ui-actions"><a class="mgd-ui-btn mgd-ui-btn--primary" :href="accountLinks.open" target="_blank" rel="noopener noreferrer">{{ accountTexts.open }}</a><button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="accountDo('disconnect')">{{ accountTexts.disconnect }}</button></div>`,"              </template>",`              <template v-else-if="accState === 'open'">`,'                <p class="mgd-ui-acc__lead">{{ accountTexts.openText }}</p>','                <div class="mgd-ui-actions">','                  <a v-if="accountUrl" class="mgd-ui-btn mgd-ui-btn--primary" :href="accountUrl" target="_blank" rel="noopener noreferrer" @click="accountOpened">{{ accountTexts.confirm }}</a>',`                  <button v-else type="button" class="mgd-ui-btn mgd-ui-btn--primary" :disabled="isSaving" @click="accountDo('connect')">{{ accountTexts.connect }}</button>`,'                  <a class="mgd-ui-btn" :href="accountLinks.register" target="_blank" rel="noopener noreferrer">{{ accountTexts.register }}</a>',"                </div>",'                <p class="mgd-ui-hint">{{ accountTexts.hint }}</p>',"              </template>",`              <p v-else-if="accState === 'off'" class="mgd-ui-acc__lead">{{ accountTexts.offline }}</p>`,'              <p v-else class="mgd-ui-acc__lead">{{ accountTexts.needReport }}</p>','              <p v-if="accountMessage" class="mgd-ui-wait" role="status">{{ accountMessage }}</p>',"            </div>","          </section>",'        <sw-card title="Info">',"          <p>Plugin: {{ status.name }}</p>",'          <p>Version: {{ updates.installed || "unbekannt" }}</p>',"        </sw-card>",'        <sw-card title="Updates">','          <p v-if="!updates.available">Die Update-Pr\xFCfung hat gerade nicht geklappt. Versuche es sp\xE4ter noch einmal.</p>','          <p v-else-if="!updates.newer">Du hast die aktuelle Version.</p>',"          <template v-else>","            <p>Version {{ updates.newest }} ist verf\xFCgbar.</p>",'            <p v-if="updates.changelog" class="mgd-kit-small">{{ updates.changelog }}</p>','            <sw-button v-if="status.canUpdate && !fallback" variant="primary" :disabled="isUpdating" :isLoading="isUpdating" @click="runUpdate">Jetzt aktualisieren</sw-button>','            <p v-if="!status.canUpdate && !fallback" class="mgd-kit-small">Den Knopf \u201EJetzt aktualisieren\u201C sehen nur Admins mit dem Recht, Erweiterungen hochzuladen und zu verwalten.</p>',"          </template>",'          <p v-if="updates.notice" class="mgd-kit-note">{{ updates.notice.text }} <a v-if="isLink(updates.notice.url)" :href="updates.notice.url" target="_blank" rel="noopener noreferrer">Zur aktuellen Version</a></p>',`          <p v-if="message" :class="messageKey === 'finishMissing' ? 'mgd-kit-note' : (messageOk ? 'mgd-kit-ok' : 'mgd-kit-error')" role="status">{{ message }}</p>`,'          <template v-if="fallback || (updates.newer && !status.canUpdate)">',"            <p>So aktualisierst du von Hand:</p>",'            <ol><li v-for="(step, i) in steps" :key="i">{{ step }}</li></ol>','            <p v-if="isLink(downloadLink)"><a :href="downloadLink" target="_blank" rel="noopener noreferrer">ZIP-Datei herunterladen</a></p>',"          </template>","        </sw-card>",'        <sw-card title="Weitere Plugins">','          <div class="mgd-kit-catalog">','            <header class="mgd-kit-catalog__hero"><div class="mgd-kit-catalog__hero-copy"><p class="mgd-kit-catalog__eyebrow"><span class="mgd-kit-catalog__brand">MGD</span> Plugin-Kollektion f\xFCr Shopware</p>',"              <h3>Mehr aus deinem<br><em>Shop machen.</em></h3><p>Durchdachte Erweiterungen von Michael Gahn DESIGN.<br>Entdecke die passenden Werkzeuge f\xFCr dein Shopware.</p></div>",'              <div class="mgd-kit-catalog__hero-art" aria-hidden="true"><span class="mgd-kit-catalog__orbit"></span>',`                <span v-for="(item, i) in heroItems" :key="item.slug" :class="'mgd-kit-catalog__hero-icon mgd-kit-catalog__hero-icon--' + i"><img v-if="mediaSrc(item.icon)" :src="mediaSrc(item.icon)" width="94" height="94" alt=""><svg v-else viewBox="0 0 128 128" width="94" height="94" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#2d2a2d"/><g fill="none" stroke="#e5c58e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#f0ebe9" stroke-width="5" stroke-linecap="round"/></svg></span>`,'                <span class="mgd-kit-catalog__art-caption">Gemacht f\xFCr dein Shopware</span></div></header>','            <div class="mgd-kit-catalog__collection-bar"><p><strong>{{ recommendations.length }} Erweiterungen</strong><span>Installation nur von Hand</span></p></div>','            <p v-if="recStale" class="mgd-kit-catalog__stale">Die Liste konnte gerade nicht aktualisiert werden. Du siehst den letzten bekannten Stand.</p>','            <section class="mgd-kit-catalog__browser" aria-label="Plugins entdecken">','              <div v-if="recommendations.length" class="mgd-kit-catalog__toolbar">',`                <div class="mgd-kit-catalog__search"><label :for="uid + '-search'"><span aria-hidden="true">\u2315</span><span class="mgd-kit-catalog__sr">Plugins durchsuchen</span></label><input :id="uid + '-search'" v-model="search" type="search" placeholder="Was m\xF6chtest du verbessern?" autocomplete="off"></div>`,'                <label class="mgd-kit-catalog__select">Preis<select v-model="price"><option value="all">Alle Preise</option><option value="free">Kostenlos</option><option value="paid">Kostenpflichtig</option></select></label>',"              </div>",'              <div class="mgd-kit-catalog__browse-heading">',`                <div v-if="recommendations.length" class="mgd-kit-catalog__categories" role="group" aria-label="Kategorie filtern"><button type="button" :aria-pressed="String(category === 'all')" @click="category = 'all'">Alle entdecken</button><button v-for="c in categories" :key="c" type="button" :aria-pressed="String(category === c)" @click="category = c">{{ c }}</button></div>`,'                <div v-if="allTags.length" class="mgd-kit-catalog__tags" role="group" aria-label="Nach Tag filtern"><span class="mgd-kit-catalog__tags-title">Tags</span><button v-for="t in allTags" :key="t" type="button" :aria-pressed="String(pickedTags.indexOf(t) >= 0)" @click="toggleTag(t)">{{ t }}</button><button v-if="pickedTags.length" type="button" class="mgd-kit-catalog__tags-reset" @click="pickedTags = []">Alle Tags zur\xFCcksetzen</button></div>','                <p class="mgd-kit-catalog__count" aria-live="polite" aria-atomic="true">{{ countLabel }}</p>',"              </div>",'              <div class="mgd-kit-catalog__grid">','                <article v-for="item in filtered" :key="item.slug" class="mgd-kit-catalog__card" :style="accentStyle(item)">','                  <div class="mgd-kit-catalog__card-art">',`                    <img v-if="mediaSrc(item.image)" class="mgd-kit-catalog__card-background" :src="mediaSrc(item.image)" width="1080" height="360" :alt="item.imageAlt || ''" :aria-hidden="item.imageAlt ? null : 'true'">`,'                    <span class="mgd-kit-catalog__category">{{ item.category }}</span>','                    <img v-if="mediaSrc(item.icon)" class="mgd-kit-catalog__card-icon" :src="mediaSrc(item.icon)" width="78" height="78" alt=""><svg v-else class="mgd-kit-catalog__card-icon" viewBox="0 0 128 128" width="78" height="78" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#2d2a2d"/><g fill="none" stroke="#e5c58e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#f0ebe9" stroke-width="5" stroke-linecap="round"/></svg>','                    <span v-if="item.version" class="mgd-kit-catalog__version">v{{ item.version }}</span>',"                  </div>",'                  <div class="mgd-kit-catalog__card-body">',`                    <div class="mgd-kit-catalog__card-heading"><h4>{{ item.name }}</h4><span class="mgd-kit-catalog__price">{{ item.tier === 'free' ? 'Kostenlos' : 'Kostenpflichtig' }}</span></div>`,'                    <p class="mgd-kit-catalog__description">{{ item.description }}</p>','                    <ul v-if="features(item).length" class="mgd-kit-catalog__features"><li v-for="(f, j) in features(item)" :key="j">{{ f }}</li></ul>',`                    <div class="mgd-kit-catalog__card-status"><span :class="'mgd-kit-catalog__status mgd-kit-catalog__status--' + stateOf(item)">{{ statusLabel(item) }}</span></div>`,'                    <div class="mgd-kit-catalog__actions">',`                      <a class="mgd-kit-catalog__details" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" :aria-label="'Details zu ' + item.name" @click="openDetails(item, $event)">Details <span aria-hidden="true">\u2197</span></a>`,`                      <a class="mgd-kit-catalog__button" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" :aria-label="item.name + ' ansehen (neuer Tab)'">Ansehen</a>`,"                    </div>","                  </div>","                </article>","              </div>",'              <div v-if="filtered.length === 0" class="mgd-kit-catalog__empty"><span aria-hidden="true">\u2315</span>','                <h4>{{ recommendations.length ? "Noch nicht das Richtige dabei?" : "Hier ist gerade nichts gelistet." }}</h4>','                <p>{{ recommendations.length ? "Versuche einen anderen Suchbegriff oder setze die Filter zur\xFCck." : "Bitte schau sp\xE4ter noch einmal vorbei." }}</p>','                <button v-if="recommendations.length" class="mgd-kit-catalog__button" type="button" @click="resetFilters">Filter zur\xFCcksetzen</button>',"              </div>","            </section>",'            <footer class="mgd-kit-catalog__footer"><p><strong>Michael Gahn DESIGN</strong><span>Werkzeuge mit einem klaren Zweck.</span></p>','              <p>{{ recCentral ? "Katalog von theme.michael-gahn.de" : "Ersatzkatalog aktiv, der zentrale Katalog ist gerade nicht erreichbar" }}<template v-if="recChecked"><br><span>Gepr\xFCft: {{ recChecked }}, Zwischenspeicherung bis zu 15 Minuten</span></template></p></footer>',`            <dialog ref="dialog" class="mgd-kit-catalog__dialog" :aria-labelledby="uid + '-dialog-title'" @close="onDialogClose" @click="onDialogClick">`,'              <div class="mgd-kit-catalog__dialog-header"><p>MGD Plugin-Kollektion</p><button ref="dialogClose" type="button" aria-label="Details schlie\xDFen" @click="closeDetails">\xD7</button></div>',`              <h2 :id="uid + '-dialog-title'">{{ dialogItem ? dialogItem.name : "Plugin-Details" }}</h2>`,'              <div v-if="dialogItem">',"                <p>{{ dialogItem.description }}</p>",'                <ul v-if="features(dialogItem).length"><li v-for="(f, j) in features(dialogItem)" :key="j">{{ f }}</li></ul>','                <p>{{ dialogItem.tier === "free" ? "Kostenlos erh\xE4ltlich." : "Kostenpflichtige Erweiterung. Informationen und Konditionen findest du beim Anbieter." }}</p>','                <a class="mgd-kit-catalog__button" :href="detailsUrl(dialogItem)" target="_blank" rel="noopener noreferrer">Mehr erfahren <span class="mgd-kit-catalog__sr">(neuer Tab)</span></a>',"              </div>","            </dialog>","          </div>","        </sw-card>",'        <sw-card v-if="status.install" title="Installation melden">','          <sw-switch-field :label="status.install.label" :value="status.install.enabled" :disabled="isSaving" @update:value="setInstall" @change="setInstall"></sw-switch-field>','          <p class="mgd-kit-small">{{ status.install.hint }}</p>','          <p class="mgd-kit-small" role="status">{{ status.install.status }}</p>',"        </sw-card>",'        <sw-card v-if="status.license" title="Lizenz">','          <label :for="licenseId">Lizenzschl\xFCssel</label>','          <input :id="licenseId" v-model="licenseToken" type="password" autocomplete="off" spellcheck="false">','          <p v-if="status.license.hasToken" class="mgd-kit-small">Eingetragen ist ein Schl\xFCssel, der auf {{ status.license.hint }} endet.</p>','          <p role="status">{{ status.license.status }}</p>','          <p v-if="licenseMessage" role="status">{{ licenseMessage }}</p>',`          <sw-button variant="primary" :disabled="isSaving" @click="saveLicense('save')">Speichern</sw-button>`,`          <sw-button v-if="status.license.hasToken" :disabled="isSaving" @click="saveLicense('remove')">Entfernen</sw-button>`,'          <p class="mgd-kit-small">Zur Pr\xFCfung gehen nur der Lizenzschl\xFCssel und die Domain deines Shops an theme.michael-gahn.de.</p>',"        </sw-card>","        </div>","      </template>","    </sw-card-view>","  </template>","</sw-page>"].join(`
`);function me(e){return typeof e=="string"&&e.length<500&&!/[\s"'<>\\]/.test(e)&&q.some(function(i){return e.indexOf(i)===0})}function V(e){return String(e||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss")}function Je(e){var i=new Date(e*1e3),r=function(c){return(c<10?"0":"")+c};return r(i.getUTCDate())+"."+r(i.getUTCMonth()+1)+"."+i.getUTCFullYear()+", "+r(i.getUTCHours())+":"+r(i.getUTCMinutes())}function ue(e){var i=e&&typeof e.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug)?e.slug:"";return"https://theme.michael-gahn.de/plugins/"+i}function Z(e){return typeof e=="string"&&$.test(e)?e:""}function X(e){return typeof e=="string"&&e.length<1e6&&j.test(e)}function Qe(e){if(!(!e||e.getElementById(f))){var i=e.createElement("style");i.id=f,i.textContent=(z.indexOf("{{")===0?"":z)+Xe+(T.indexOf("{{")===0?"":T)+".mgd-kit-sw-ui{margin:0 0 24px;padding:16px;border-radius:18px;background:var(--mgd-ui-surface);color:var(--mgd-ui-text)}.mgd-kit-sw-ui .mgd-ui-head{margin-top:0}.mgd-kit-sw-ui .sw-card{background:var(--mgd-ui-bg);border-color:var(--mgd-ui-border);color:var(--mgd-ui-text);box-shadow:var(--mgd-ui-shadow-sm)}.mgd-kit-sw-ui .sw-card__title,.mgd-kit-sw-ui .sw-card h3,.mgd-kit-sw-ui .sw-card h4{color:var(--mgd-ui-heading)}.mgd-kit-sw-ui .sw-card p,.mgd-kit-sw-ui .sw-card li,.mgd-kit-sw-ui .sw-card label,.mgd-kit-sw-ui .sw-field__label label{color:var(--mgd-ui-text)}.mgd-kit-sw-ui .sw-card .mgd-kit-small{color:var(--mgd-ui-text-muted)}.mgd-kit-sw-ui .sw-card input[type=password]{background:var(--mgd-ui-bg);color:var(--mgd-ui-text);border-color:var(--mgd-ui-border-strong)}.mgd-kit-sw-ui .sw-card a:not(.mgd-ui-btn):not(.mgd-kit-catalog__button){color:var(--mgd-ui-info)}.mgd-kit-sw-ui .sw-card:has(.mgd-kit-catalog){background:transparent;border:0;box-shadow:none}",e.head.appendChild(i)}}var pe={template:Ye,inject:["loginService","acl"],data:function(){return{isLoading:!0,loadError:!1,isUpdating:!1,isSaving:!1,status:{},recommendations:[],recStale:!1,recCentral:!0,recChecked:"",media:{},search:"",price:"all",category:"all",pickedTags:[],dialogItem:null,trigger:null,message:"",messageKey:"",messageOk:!1,fallback:null,licenseToken:"",licenseMessage:"",account:null,accountTexts:{},accountLinks:{},accountUrl:"",accountMessage:""}},computed:{title:function(){return"MGD AI Kennzeichnung"},updates:function(){return this.status.updates||{}},steps:function(){var e=this.fallback&&Array.isArray(this.fallback.steps)?this.fallback.steps:this.status.fallbackSteps;return Array.isArray(e)?e:[]},downloadLink:function(){return this.fallback&&this.fallback.url?this.fallback.url:this.updates.downloadUrl},accState:function(){var e=this.account&&this.account.state;return e==="connected"||e==="open"||e==="off"?e:"none"},pillText:function(){var e=this.accountTexts||{};return{connected:e.pillConnected,open:e.pillOpen,off:e.pillOff,none:e.pillNone}[this.accState]||""},pillClass:function(){var e={connected:"ok",open:"accent",off:"warn",none:""}[this.accState];return e?["mgd-ui-pill","mgd-ui-pill--"+e]:["mgd-ui-pill"]},licenseId:function(){return g+"-license"},uid:function(){return g+"-cat"},heroItems:function(){return this.recommendations.slice(0,3)},allTags:function(){var e=[];return(this.recommendations||[]).forEach(function(i){(Array.isArray(i.tags)?i.tags:[]).forEach(function(r){typeof r=="string"&&r&&e.indexOf(r)<0&&e.push(r)})}),e},categories:function(){var e=[];return this.recommendations.forEach(function(i){typeof i.category=="string"&&i.category&&e.indexOf(i.category)<0&&e.push(i.category)}),e},filtered:function(){var e=this,i=V(e.search).trim().split(/\s+/).filter(Boolean);return e.recommendations.filter(function(r){var c=Array.isArray(r.tags)?r.tags:[],m=V([r.name,r.description,r.category].concat(e.features(r),c).join(" ")),p=e.pickedTags.every(function(w){return c.indexOf(w)>=0});return p&&(e.category==="all"||r.category===e.category)&&(e.price==="all"||r.tier===e.price)&&i.every(function(w){return m.indexOf(w)>=0})})},countLabel:function(){var e=this.filtered.length;return e+" "+(e===1?"Plugin":"Plugins")}},created:function(){Qe(n.document),this.load()},methods:{isLink:me,detailsUrl:ue,setRecommendations:function(e){var i=Array.isArray(e.items)?e.items:[];this.recommendations=i.filter(function(r){return r&&typeof r.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.slug)&&typeof r.name=="string"}),this.recStale=e.source==="stale"||e.source==="fallback",this.recCentral=e.source==="fresh"||e.source==="cache"||e.source==="stale",this.recChecked=typeof e.checkedAt=="number"&&e.checkedAt>0?Je(e.checkedAt):""},loadMedia:function(){var e=this,i=[];return e.recommendations.forEach(function(r){[r.icon,r.image].forEach(function(c){Z(c)&&i.indexOf(c)<0&&i.push(c)})}),i.reduce(function(r,c){return r.then(function(){return e.http().get(h+"/media/"+c,e.opts()).then(function(m){var p=m&&m.data?m.data.data:"";if(X(p)){var w=Object.assign({},e.media);w[c]=p,e.media=w}}).catch(function(){})})},Promise.resolve())},mediaSrc:function(e){var i=Z(e);return i&&X(this.media[i])?this.media[i]:""},features:function(e){return e&&Array.isArray(e.features)?e.features.filter(function(i){return typeof i=="string"}).slice(0,3):[]},accentStyle:function(e){return e&&typeof e.accent=="string"&&C.test(e.accent)?{"--mgd-kit-cat-accent":e.accent}:{}},stateOf:function(e){return e&&(e.state==="installed"||e.state==="update")?e.state:"available"},statusLabel:function(e){return e&&e.active===!0?"Aktiv":e&&e.installed===!0?"Installiert, inaktiv":"F\xFCr deinen Shop"},resetFilters:function(){this.search="",this.price="all",this.category="all",this.pickedTags=[]},toggleTag:function(e){var i=this.pickedTags.indexOf(e);this.pickedTags=i>=0?this.pickedTags.filter(function(r){return r!==e}):this.pickedTags.concat([e])},openDetails:function(e,i){var r=this.$refs?this.$refs.dialog:null;!r||typeof r.showModal!="function"||(i&&(i.preventDefault(),this.trigger=i.currentTarget||null),this.dialogItem=e,r.showModal(),this.$refs.dialogClose&&this.$refs.dialogClose.focus())},closeDetails:function(){this.$refs&&this.$refs.dialog&&this.$refs.dialog.close()},onDialogClick:function(e){e&&this.$refs&&e.target===this.$refs.dialog&&this.closeDetails()},onDialogClose:function(){this.trigger&&typeof this.trigger.focus=="function"&&this.trigger.focus()},http:function(){return Shopware.Application.getContainer("init").httpClient},opts:function(){return{headers:{Authorization:"Bearer "+this.loginService.getToken(),"Content-Type":"application/json"}}},load:function(){var e=this;return e.isLoading=!0,e.http().get(h+"/status",e.opts()).then(function(i){return e.status=i&&i.data?i.data:{},e.loadError=!1,e.loadAccount(),e.http().get(h+"/recommendations",e.opts()).then(function(r){return e.setRecommendations(r&&r.data?r.data:{}),e.loadMedia()}).catch(function(){e.recommendations=[],e.recStale=!0,e.recCentral=!1})}).catch(function(){e.loadError=!0}).then(function(){e.isLoading=!1})},runUpdate:function(){var e=this;return e.isUpdating||!B.every(function(i){return e.acl.can(i)})?null:(e.isUpdating=!0,e.message="",e.fallback=null,e.http().post(h+"/update",{},e.opts()).then(function(i){var r=i&&i.data?i.data:{};return r.ok===!0&&r.step==="uploaded"?(e.show(r),e.http().post(h+"/update/finish",{},e.opts()).then(function(c){e.show(c&&c.data?c.data:{})}).catch(function(c){if(c&&c.response&&c.response.status===404)return e.showKey("finishMissing"),null;throw c})):(e.show(r),null)}).catch(function(i){e.show(i&&i.response&&i.response.data?i.response.data:{})}).then(function(){e.isUpdating=!1}))},showKey:function(e){this.messageKey=e,this.messageOk=!1,this.message=ge[e]||"",this.fallback=null},show:function(e){this.messageKey="",this.messageOk=e.ok===!0,this.message=typeof e.message=="string"?e.message:"Das Update hat nicht geklappt.",this.fallback=e.ok===!0?null:e.fallback||{url:this.updates.downloadUrl,steps:this.status.fallbackSteps}},setInstall:function(e){var i=this;return typeof e!="boolean"||!i.status.install||e===i.status.install.enabled||i.isSaving?null:(i.isSaving=!0,i.http().post(h+"/install-report",{enabled:e},i.opts()).then(function(r){r&&r.data&&r.data.install&&(i.status.install=r.data.install)}).catch(function(){i.status.install=Object.assign({},i.status.install,{status:"Das Speichern hat nicht geklappt."})}).then(function(){i.isSaving=!1}))},loadAccount:function(e){var i=this;return i.http().get(h+"/account"+(e===!0?"?fresh=1":""),i.opts()).then(function(r){var c=r&&r.data?r.data:{};i.accountTexts=c.texts||{},i.accountLinks=c.links||{},i.account=c.account||null,i.$nextTick(function(){n.mgdMode&&n.mgdMode.apply()})}).catch(function(){i.account=null})},accountDo:function(e){var i=this;return i.isSaving?null:(i.isSaving=!0,i.accountMessage="",i.http().post(h+"/account",{do:e},i.opts()).then(function(r){var c=r&&r.data?r.data:{};i.accountMessage=c.message||"",i.accountUrl=typeof c.url=="string"&&c.url.indexOf("https://theme.michael-gahn.de/")===0?c.url:"",c.account&&(i.account=c.account)}).catch(function(){i.accountMessage="Das hat nicht geklappt."}).then(function(){i.isSaving=!1}))},accountOpened:function(){var e=this;setTimeout(function(){e.accountUrl="",e.accountMessage=""},500),window.addEventListener("focus",function i(){window.removeEventListener("focus",i),e.loadAccount(!0)})},saveLicense:function(e){var i=this;return i.isSaving=!0,i.http().post(h+"/license",{action:e,token:e==="save"?i.licenseToken:""},i.opts()).then(function(r){var c=r&&r.data?r.data:{};i.licenseMessage=c.message||"",c.license&&(i.status.license=c.license)}).catch(function(r){var c=r&&r.response&&r.response.data?r.response.data:{};i.licenseMessage=c.message||"Das hat nicht geklappt."}).then(function(){i.licenseToken="",i.isSaving=!1})}}};(function(){"use strict";if(window.MGDColor)return;let e={pick:"Farbe w\xE4hlen",dialog:"Farbw\xE4hler",area:"S\xE4ttigung und Helligkeit",areaValue:"S\xE4ttigung %s %, Helligkeit %v %",hue:"Farbton",hex:"HEX",copy:"Kopieren",copied:"Kopiert",copyFail:"Kopieren hat nicht geklappt. Das Feld ist markiert, bitte mit Strg+C (Mac: Cmd+C) kopieren.",quick:"Schnellfarben",recent:"Zuletzt benutzt",mine:"Meine Farben",save:"Farbe speichern",remove:"%c entfernen",empty:"Noch keine Farben gespeichert.",done:"Fertig",cancel:"Abbrechen",clear:"Leeren",invalid:"Bitte eine Farbe wie #1A2B3C eingeben.",none:"keine"},i=["#000000","#FFFFFF","#1E2C2C","#D6C49A","#B73843","#2271B1","#00A32A","#DBA617","#8C5BD6","#F0F0F1"],r=24,c=8,m=/^#[0-9A-F]{6}$/,p=t=>{let o=String(t||"").trim().toUpperCase();return o.startsWith("#")||(o="#"+o),/^#[0-9A-F]{3}$/.test(o)&&(o="#"+o[1]+o[1]+o[2]+o[2]+o[3]+o[3]),m.test(o)?o:null},w=t=>[1,3,5].map(o=>parseInt(t.slice(o,o+2),16)),L=(t,o,s)=>"#"+[t,o,s].map(l=>Math.round(l).toString(16).padStart(2,"0")).join("").toUpperCase(),I=t=>{let[o,s,l]=w(t).map(gt=>gt/255),u=Math.max(o,s,l),S=Math.min(o,s,l),y=u-S,Ee=0;return y&&(Ee=u===o?(s-l)/y%6:u===s?(l-o)/y+2:(o-s)/y+4),{h:(Ee*60+360)%360,s:u?y/u:0,v:u}},Y=({h:t,s:o,v:s})=>{let l=u=>{let S=(u+t/60)%6;return(s-s*o*Math.max(0,Math.min(S,4-S,1)))*255};return L(l(5),l(3),l(1))},J=(t,o,s)=>Math.min(s,Math.max(o,t)),be=(t,o)=>Object.keys(o).reduce((s,l)=>s.split("%"+l).join(o[l]),t),b=(t,o,s)=>{let l=document.createElement(t);return o&&(l.className=o),Object.entries(s||{}).forEach(([u,S])=>l.setAttribute(u,S)),l},U=(t,o)=>(Array.isArray(t)?t:[]).map(p).filter((s,l,u)=>s&&u.indexOf(s)===l).slice(0,o),Q={load:async()=>{try{return JSON.parse(localStorage.getItem("mgd-color")||"{}")}catch{return{}}},save:async t=>{try{localStorage.setItem("mgd-color",JSON.stringify(t))}catch{}}},x=null,rt=async()=>{if(x)return x;let t={};try{t=await Q.load()||{}}catch{t={}}return x={mine:U(t.mine,r),recent:U(t.recent,c)},x},ee=()=>{try{Q.save({mine:x.mine,recent:x.recent})}catch{}},v=null,d={},_=null,k={h:0,s:0,v:0},D="",ve=null,dt=()=>{v=b("div","mgd-color",{role:"dialog","aria-label":e.dialog,hidden:""}),d.area=b("div","mgd-color__area",{role:"slider",tabindex:"0","aria-label":e.area,"aria-valuemin":"0","aria-valuemax":"100"}),d.thumb=b("span","mgd-color__thumb",{"aria-hidden":"true"}),d.area.append(d.thumb),d.hue=b("input","mgd-color__hue",{type:"range",min:"0",max:"360",step:"1","aria-label":e.hue});let t=b("div","mgd-color__row");d.preview=b("span","mgd-color__preview",{"aria-hidden":"true"});let o="mgd-color-hex-"+Math.random().toString(36).slice(2,8),s=b("label","mgd-color__label",{for:o});s.textContent=e.hex,d.hex=b("input","mgd-color__hex",{id:o,type:"text",maxlength:"7",spellcheck:"false",autocomplete:"off",inputmode:"text"}),d.copy=b("button","mgd-color__btn",{type:"button"}),d.copy.textContent=e.copy,t.append(d.preview,s,d.hex,d.copy),d.msg=b("p","mgd-color__msg",{role:"status","aria-live":"polite"}),d.quick=te(e.quick),d.recent=te(e.recent),d.mine=te(e.mine),d.save=b("button","mgd-color__btn mgd-color__save",{type:"button"}),d.save.textContent=e.save,d.mine.box.after(d.save);let l=b("div","mgd-color__foot");d.clear=b("button","mgd-color__btn mgd-color__clear",{type:"button"}),d.clear.textContent=e.clear,d.cancel=b("button","mgd-color__btn",{type:"button"}),d.cancel.textContent=e.cancel,d.done=b("button","mgd-color__btn mgd-color__btn--primary",{type:"button"}),d.done.textContent=e.done,l.append(d.clear,d.cancel,d.done),v.append(d.area,d.hue,t,d.msg,d.quick.wrap,d.recent.wrap,d.mine.wrap,l),document.body.append(v),st()};function te(t){let o=b("div","mgd-color__group"),s=b("p","mgd-color__title");s.textContent=t;let l=b("div","mgd-color__swatches",{role:"list"});return o.append(s,l),{wrap:o,box:l}}let M=(t,o,s)=>{if(t.box.replaceChildren(),!o.length&&s){let l=b("p","mgd-color__empty");l.textContent=e.empty,t.box.append(l)}o.forEach(l=>{let u=b("span","mgd-color__item",{role:"listitem"}),S=b("button","mgd-color__chip",{type:"button","aria-label":l,title:l,"data-c":l});if(S.style.background=l,u.append(S),s){let y=b("button","mgd-color__del",{type:"button","aria-label":be(e.remove,{c:l}),"data-del":l});y.textContent="\xD7",u.append(y)}t.box.append(u)}),!s&&!o.length?t.wrap.hidden=!0:t.wrap.hidden=!1},O=(t,o)=>{let s=Y(k);d.area.style.setProperty("--mgd-hue","hsl("+k.h+" 100% 50%)"),d.thumb.style.left=k.s*100+"%",d.thumb.style.top=(1-k.v)*100+"%",d.thumb.style.background=s,d.area.setAttribute("aria-valuenow",String(Math.round(k.s*100))),d.area.setAttribute("aria-valuetext",be(e.areaValue,{s:Math.round(k.s*100),v:Math.round(k.v*100)})),t!=="hue"&&(d.hue.value=String(Math.round(k.h))),t!=="hex"&&(d.hex.value=s),d.preview.style.background=s,o||ne(s)};function ie(t,o){t.classList.toggle("mgd-color__swatch--empty",!o),t.style.background=o||"",t.setAttribute("aria-label",e.pick+": "+(o||e.none))}let ne=t=>{_&&(_.input.value=t,ie(_.btn,t),_.input.dispatchEvent(new Event("input",{bubbles:!0})))},ke=(t,o)=>{let s=p(t);if(!s)return!1;let l=k.h;return k=I(s),k.s===0&&(k.h=l),O(o),!0},xe=t=>{let o=d.area.getBoundingClientRect();k.s=J((t.clientX-o.left)/o.width,0,1),k.v=1-J((t.clientY-o.top)/o.height,0,1),O()};function st(){d.area.addEventListener("pointerdown",t=>{d.area.setPointerCapture(t.pointerId),xe(t),d.area.focus()}),d.area.addEventListener("pointermove",t=>{d.area.hasPointerCapture(t.pointerId)&&xe(t)}),d.area.addEventListener("keydown",t=>{let o=t.shiftKey?.1:.01,s={ArrowLeft:["s",-o],ArrowRight:["s",o],ArrowUp:["v",o],ArrowDown:["v",-o]}[t.key];s&&(t.preventDefault(),k[s[0]]=J(k[s[0]]+s[1],0,1),O())}),d.hue.addEventListener("input",()=>{k.h=Number(d.hue.value),O("hue")}),d.hex.addEventListener("input",()=>{let t=p(d.hex.value);d.msg.textContent=t||d.hex.value.length<4?"":e.invalid,t&&ke(t,"hex")}),d.copy.addEventListener("click",()=>{let t=Y(k),o=()=>{d.msg.textContent=e.copied+": "+t},s=()=>{d.hex.value=t,d.hex.focus(),d.hex.select();let l=!1;try{l=document.execCommand&&document.execCommand("copy")}catch{l=!1}d.msg.textContent=l?e.copied+": "+t:e.copyFail};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t).then(o,s):s()}),v.addEventListener("click",t=>{let o=t.target.closest("[data-del]");if(o){x.mine=x.mine.filter(l=>l!==o.dataset.del),ee(),M(d.mine,x.mine,!0),d.save.focus();return}let s=t.target.closest("[data-c]");s&&ke(s.dataset.c)}),d.save.addEventListener("click",()=>{let t=Y(k);x.mine=U([t,...x.mine],r),ee(),M(d.mine,x.mine,!0)}),d.clear.addEventListener("click",()=>{ne(""),D="",A(!0)}),d.cancel.addEventListener("click",()=>A(!1)),d.done.addEventListener("click",()=>A(!0)),v.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),A(!1)),t.key==="Tab"&&lt(t)}),document.addEventListener("pointerdown",t=>{!v.hidden&&!v.contains(t.target)&&(!_||t.target!==_.btn)&&A(!0)}),window.addEventListener("resize",()=>{v.hidden||we()})}function lt(t){let o=[...v.querySelectorAll("button, input, [tabindex='0']")].filter(u=>!u.closest("[hidden]"));if(!o.length)return;let s=o[0],l=o[o.length-1];t.shiftKey&&document.activeElement===s?(t.preventDefault(),l.focus()):!t.shiftKey&&document.activeElement===l&&(t.preventDefault(),s.focus())}let we=()=>{if(v.classList.toggle("mgd-color--sheet",window.innerWidth<600),window.innerWidth<600){v.style.left=v.style.top="";return}let t=_.btn.getBoundingClientRect(),o=v.offsetWidth,s=v.offsetHeight,l=t.left+window.scrollX,u=t.bottom+window.scrollY+6;l+o>window.scrollX+document.documentElement.clientWidth-8&&(l=window.scrollX+document.documentElement.clientWidth-o-8),t.bottom+s+6>window.innerHeight&&t.top-s-6>0?u=t.top+window.scrollY-s-6:t.bottom+s+6>window.innerHeight&&(u=window.scrollY+Math.max(8,window.innerHeight-s-8)),v.style.left=Math.max(8,l)+"px",v.style.top=Math.max(8,u)+"px"},_e=async t=>{v||dt(),await rt(),_=t,ve=t.btn,D=p(t.input.value)||"",k=I(D||"#000000"),d.msg.textContent="",M(d.quick,i,!1),M(d.recent,x.recent,!1),M(d.mine,x.mine,!0),v.hidden=!1,t.btn.setAttribute("aria-expanded","true"),O(void 0,!0),we(),d.area.focus()},A=t=>{if(!_||v.hidden)return;if(!t)ne(D);else{let s=p(_.input.value);s&&s!==D&&(x.recent=U([s,...x.recent],c),ee())}_.input.dispatchEvent(new Event("change",{bubbles:!0})),_.btn.setAttribute("aria-expanded","false"),v.hidden=!0;let o=ve;_=null,o&&o.focus()},ye=t=>{if(!t||t.dataset.mgdColorReady)return;t.dataset.mgdColorReady="1";let o=t.type==="color"?t.getAttribute("value")||"":t.value,s=p(o)||"";t.type==="color"&&(t.type="text"),t.value=s,t.classList.add("mgd-color__input"),t.setAttribute("maxlength","7"),t.setAttribute("spellcheck","false");let l=b("span","mgd-color__field");t.before(l);let u=b("button","mgd-color__swatch",{type:"button","aria-haspopup":"dialog","aria-expanded":"false"});ie(u,s),l.append(u,t);let S={input:t,btn:u};u.addEventListener("click",()=>_===S&&!v.hidden?A(!0):_e(S)),t.addEventListener("input",()=>{let y=p(t.value);(y||t.value==="")&&ie(u,y||"")}),t.addEventListener("blur",()=>{let y=p(t.value);y&&(t.value=y)})},ct=(t,o)=>{if(!t||!o||o.dataset.mgdColorReady)return;o.dataset.mgdColorReady="1",o.setAttribute("aria-haspopup","dialog");let s={input:t,btn:o};o.addEventListener("click",l=>{l.preventDefault(),l.stopImmediatePropagation(),_===s&&v&&!v.hidden?A(!0):_e(s)},!0)},Se="input[type=color], input.wp-color-picker, input[data-mgd-color]",ae=t=>(t||document).querySelectorAll(Se).forEach(ye);window.MGDColor={texts:e,attach:ye,bind:ct,init:ae,addSelector:t=>{typeof t=="string"&&t.trim()!==""&&(Se+=", "+t)},norm:p,setStore:t=>{t&&typeof t.load=="function"&&typeof t.save=="function"&&(Q=t,x=null)},setTexts:t=>Object.assign(e,t||{})},ae(),document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>ae())})();var he=`/* MGD Farbw\xE4hler - Hell/Dunkel per prefers-color-scheme, ohne externe Schriften */
.mgd-color {
  --mgd-c-bg: #ffffff;
  --mgd-c-fg: #1d2327;
  --mgd-c-muted: #50575e;
  --mgd-c-line: #dcdcde;
  --mgd-c-soft: #f6f7f7;
  --mgd-c-accent: #25262a;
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
    --mgd-c-accent-fg: #25262a;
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
`,et="MGDAIImageLabels",tt=!1;function it(){var e=function(){return Shopware.Application.getContainer("init").httpClient},i=function(){return{headers:{Authorization:"Bearer "+Shopware.Service("loginService").getToken(),"Content-Type":"application/json"}}},r=function(){try{return JSON.parse(n.localStorage.getItem("mgd-color-recent")||"[]")}catch{return[]}};return{load:function(){return e().get(h+"/colors",i()).then(function(c){return{mine:c&&c.data&&c.data.mine||[],recent:r()}}).catch(function(){return{mine:[],recent:r()}})},save:function(c){try{n.localStorage.setItem("mgd-color-recent",JSON.stringify(c.recent||[]))}catch{}return e().post(h+"/colors",{mine:c.mine||[]},i()).catch(function(){})}}}function fe(e){try{var i=n.MGDColor;if(!i||!e||!e.$el||!e.$el.querySelector)return;var r=String(e.$attrs&&e.$attrs.name||e.name||""),c=tt&&!!(e.$el.closest&&e.$el.closest(".sw-theme-manager-detail"));if(r.indexOf(et+".config.")!==0&&!c)return;if(!document.getElementById("mgd-color-style")&&he.indexOf("{{")!==0){var m=document.createElement("style");m.id="mgd-color-style",m.textContent=he,document.head.appendChild(m)}i.setStore(it());var p=e.$el.querySelector("input"),w=e.$el.querySelector(".sw-colorpicker__previewWrapper, .sw-colorpicker__preview-wrapper, .sw-colorpicker__preview");p&&w&&i.bind(p,w)}catch{}}function nt(){Shopware.Component.override&&Shopware.Component.override("sw-colorpicker",{mounted:function(){var e=this;e.$nextTick(function(){fe(e)})}})}var at={PRODUCT:a,colorBind:fe,MODULE:g,TEXTS:ge,CATALOG_CSS:T,isLink:me,detailsUrl:ue,mediaName:Z,isDataUri:X,normalize:V,component:pe};if(typeof module<"u"&&module.exports&&(module.exports=at),!(typeof Shopware>"u")){Shopware.Component.register(g+"-page",pe),nt();var ot=!0;Shopware.Module.register(g,{type:"plugin",name:g,title:"MGD AI Kennzeichnung",description:"Updates, weitere Plugins und Einstellungen",color:"#1f2d3d",icon:"regular-cog",routes:{index:{component:g+"-page",path:"index",meta:{parentPath:"sw.settings.index.plugins",privilege:"system_config:read"}}},settingsItem:ot?[{name:g,to:g.replace(/-/g,".")+".index",label:"MGD AI Kennzeichnung",group:"plugins",icon:"regular-cog",privilege:"system_config:read"}]:[]})}})(typeof window<"u"?window:void 0);Shopware.Locale.extend("de-DE",Ie);Shopware.Locale.extend("en-GB",Ae);})();

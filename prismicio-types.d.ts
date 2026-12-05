import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

/**
 * Primary content in *About Page → Slice zone → Text → Primary*
 */
export interface AboutPageDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *About Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: about_page.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *About Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: about_page.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *About Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: about_page.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *About Page → Slice zone*
 */
export type AboutPageDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<AboutPageDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *About Page → Slice zone → Team → Primary*
 */
export interface AboutPageDocumentDataBodyTeamSlicePrimary {
	/**
	 * Team Section field in *About Page → Slice zone → Team → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Management
	 * - **API ID Path**: about_page.body[].team.primary.team_section
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	team_section: prismic.RichTextField;
}

/**
 * Item content in *About Page → Slice zone → Team → Items*
 */
export interface AboutPageDocumentDataBodyTeamSliceItem {
	/**
	 * First and LastName field in *About Page → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: John Doe
	 * - **API ID Path**: about_page.body[].team.items.first_and_lastname
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	first_and_lastname: prismic.RichTextField;
	
	/**
	 * Position field in *About Page → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Trail Director
	 * - **API ID Path**: about_page.body[].team.items.position
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	position: prismic.RichTextField;
	
	/**
	 * email field in *About Page → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: position@simbs.com
	 * - **API ID Path**: about_page.body[].team.items.email
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;
	
	/**
	 * description field in *About Page → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Description of position
	 * - **API ID Path**: about_page.body[].team.items.description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Portrait field in *About Page → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.body[].team.items.portrait
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	portrait: prismic.ImageField<"Mobile">;
}

/**
 * Slice for *About Page → Slice zone*
 */
export type AboutPageDocumentDataBodyTeamSlice = prismic.Slice<"team", Simplify<AboutPageDocumentDataBodyTeamSlicePrimary>, Simplify<AboutPageDocumentDataBodyTeamSliceItem>>

/**
 * Primary content in *About Page → Slice zone → Info Panel → Primary*
 */
export interface AboutPageDocumentDataBodyInfoPanelSlicePrimary {
	/**
	 * Info Title field in *About Page → Slice zone → Info Panel → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.body[].info_panel.primary.info_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_title: prismic.RichTextField;
}

/**
 * Item content in *About Page → Slice zone → Info Panel → Items*
 */
export interface AboutPageDocumentDataBodyInfoPanelSliceItem {
	/**
	 * Info Image field in *About Page → Slice zone → Info Panel → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.body[].info_panel.items.info_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	info_image: prismic.ImageField<never>;
	
	/**
	 * Info Slogan field in *About Page → Slice zone → Info Panel → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.body[].info_panel.items.info_slogan
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_slogan: prismic.RichTextField;
	
	/**
	 * Info Description field in *About Page → Slice zone → Info Panel → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.body[].info_panel.items.info_description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_description: prismic.RichTextField;
}

/**
 * Slice for *About Page → Slice zone*
 */
export type AboutPageDocumentDataBodyInfoPanelSlice = prismic.Slice<"info_panel", Simplify<AboutPageDocumentDataBodyInfoPanelSlicePrimary>, Simplify<AboutPageDocumentDataBodyInfoPanelSliceItem>>

type AboutPageDocumentDataBodySlice = AboutPageDocumentDataBodyTextSlice | AboutPageDocumentDataBodyTeamSlice | AboutPageDocumentDataBodyInfoPanelSlice

/**
 * Content for About Page documents
 */
interface AboutPageDocumentData {
	/**
	 * Title field in *About Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: About Us
	 * - **API ID Path**: about_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *About Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: We Do Things
	 * - **API ID Path**: about_page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Image field in *About Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Description field in *About Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Slice zone field in *About Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<AboutPageDocumentDataBodySlice>;
}

/**
 * About Page document from Prismic
 *
 * - **API ID**: `about_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AboutPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<AboutPageDocumentData>, "about_page", Lang>;

/**
 * Primary content in *Advocacy Page → Slice zone → Text → Primary*
 */
export interface AdvocacyPageDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Advocacy Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: advocacy_page.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Advocacy Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: advocacy_page.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Advocacy Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: advocacy_page.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Advocacy Page → Slice zone*
 */
export type AdvocacyPageDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<AdvocacyPageDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *Advocacy Page → Slice zone → Info Panel → Primary*
 */
export interface AdvocacyPageDocumentDataBodyInfoPanelSlicePrimary {
	/**
	 * Info Title field in *Advocacy Page → Slice zone → Info Panel → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: advocacy_page.body[].info_panel.primary.info_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_title: prismic.RichTextField;
}

/**
 * Item content in *Advocacy Page → Slice zone → Info Panel → Items*
 */
export interface AdvocacyPageDocumentDataBodyInfoPanelSliceItem {
	/**
	 * Info Image field in *Advocacy Page → Slice zone → Info Panel → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: advocacy_page.body[].info_panel.items.info_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	info_image: prismic.ImageField<never>;
	
	/**
	 * Info Slogan field in *Advocacy Page → Slice zone → Info Panel → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: advocacy_page.body[].info_panel.items.info_slogan
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_slogan: prismic.RichTextField;
	
	/**
	 * Info Description field in *Advocacy Page → Slice zone → Info Panel → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: advocacy_page.body[].info_panel.items.info_description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_description: prismic.RichTextField;
}

/**
 * Slice for *Advocacy Page → Slice zone*
 */
export type AdvocacyPageDocumentDataBodyInfoPanelSlice = prismic.Slice<"info_panel", Simplify<AdvocacyPageDocumentDataBodyInfoPanelSlicePrimary>, Simplify<AdvocacyPageDocumentDataBodyInfoPanelSliceItem>>

/**
 * Primary content in *Advocacy Page → Slice zone → Pull Quote → Primary*
 */
export interface AdvocacyPageDocumentDataBodyPullQuoteSlicePrimary {
	/**
	 * Quote field in *Advocacy Page → Slice zone → Pull Quote → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Post Quote...
	 * - **API ID Path**: advocacy_page.body[].pull_quote.primary.quote
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	quote: prismic.RichTextField;
}

/**
 * Slice for *Advocacy Page → Slice zone*
 */
export type AdvocacyPageDocumentDataBodyPullQuoteSlice = prismic.Slice<"pull_quote", Simplify<AdvocacyPageDocumentDataBodyPullQuoteSlicePrimary>, never>

type AdvocacyPageDocumentDataBodySlice = AdvocacyPageDocumentDataBodyTextSlice | AdvocacyPageDocumentDataBodyInfoPanelSlice | AdvocacyPageDocumentDataBodyPullQuoteSlice

/**
 * Content for Advocacy Page documents
 */
interface AdvocacyPageDocumentData {
	/**
	 * Title field in *Advocacy Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Advocacy
	 * - **API ID Path**: advocacy_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Advocacy Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: SIMBS Does Things
	 * - **API ID Path**: advocacy_page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Image field in *Advocacy Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: advocacy_page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Description field in *Advocacy Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: What does advocacy mean for SIMBS?
	 * - **API ID Path**: advocacy_page.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Slice zone field in *Advocacy Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: advocacy_page.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<AdvocacyPageDocumentDataBodySlice>;
}

/**
 * Advocacy Page document from Prismic
 *
 * - **API ID**: `advocacy_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AdvocacyPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<AdvocacyPageDocumentData>, "advocacy_page", Lang>;

/**
 * Content for Announcement Banner documents
 */
interface AnnouncementBannerDocumentData {
	/**
	 * Show banner field in *Announcement Banner*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: announcement_banner.show_banner
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_banner: prismic.BooleanField;
	
	/**
	 * Message field in *Announcement Banner*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: announcement_banner.message
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	message: prismic.RichTextField;
	
	/**
	 * Link field in *Announcement Banner*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: announcement_banner.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Announcement Banner document from Prismic
 *
 * - **API ID**: `announcement_banner`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AnnouncementBannerDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<AnnouncementBannerDocumentData>, "announcement_banner", Lang>;

/**
 * Content for Author documents
 */
interface AuthorDocumentData {
	/**
	 * First Name field in *Author*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Jane
	 * - **API ID Path**: author.first_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	first_name: prismic.KeyTextField;
	
	/**
	 * Last Name field in *Author*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Doe
	 * - **API ID Path**: author.last_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	last_name: prismic.KeyTextField;
}

/**
 * Author document from Prismic
 *
 * - **API ID**: `author`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AuthorDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<AuthorDocumentData>, "author", Lang>;

/**
 * Content for Blog Home documents
 */
interface BlogHomeDocumentData {
	/**
	 * Title field in *Blog Home*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Blog
	 * - **API ID Path**: blog_home.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Blog Home*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: News About Things
	 * - **API ID Path**: blog_home.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Image field in *Blog Home*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blog_home.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Blog Home document from Prismic
 *
 * - **API ID**: `blog_home`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type BlogHomeDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<BlogHomeDocumentData>, "blog_home", Lang>;

/**
 * Content for Blog Post Category documents
 */
interface BlogPostCategoryDocumentData {
	/**
	 * Category Name field in *Blog Post Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: News
	 * - **API ID Path**: blog_post_category.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Description field in *Blog Post Category*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Up to date news about SIMBS.
	 * - **API ID Path**: blog_post_category.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
}

/**
 * Blog Post Category document from Prismic
 *
 * - **API ID**: `blog_post_category`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type BlogPostCategoryDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<BlogPostCategoryDocumentData>, "blog_post_category", Lang>;

/**
 * Primary content in *Events Page → Slice zone → Text → Primary*
 */
export interface EventsPageDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Events Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: events_page.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Events Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: events_page.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Events Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: events_page.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Events Page → Slice zone*
 */
export type EventsPageDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<EventsPageDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *Events Page → Slice zone → Text with Embed → Primary*
 */
export interface EventsPageDocumentDataBodyTextWithEmbedSlicePrimary {
	/**
	 * anchor field in *Events Page → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: events_page.body[].text_with_embed.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Events Page → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: events_page.body[].text_with_embed.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Raw Embed field in *Events Page → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: <html>...
	 * - **API ID Path**: events_page.body[].text_with_embed.primary.raw_embed
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	raw_embed: prismic.RichTextField;
	
	/**
	 * text field in *Events Page → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: events_page.body[].text_with_embed.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Events Page → Slice zone*
 */
export type EventsPageDocumentDataBodyTextWithEmbedSlice = prismic.Slice<"text_with_embed", Simplify<EventsPageDocumentDataBodyTextWithEmbedSlicePrimary>, never>

type EventsPageDocumentDataBodySlice = EventsPageDocumentDataBodyTextSlice | EventsPageDocumentDataBodyTextWithEmbedSlice

/**
 * Content for Events Page documents
 */
interface EventsPageDocumentData {
	/**
	 * Title field in *Events Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: events_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Events Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Subtitle
	 * - **API ID Path**: events_page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Image field in *Events Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Description field in *Events Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_page.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Slice zone field in *Events Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_page.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<EventsPageDocumentDataBodySlice>;
}

/**
 * Events Page document from Prismic
 *
 * - **API ID**: `events_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type EventsPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<EventsPageDocumentData>, "events_page", Lang>;

/**
 * Primary content in *Home Page → Slice zone → CTA Cards → Primary*
 */
export interface HomePageDocumentDataBodyCtaCardsSlicePrimary {
	/**
	 * CTA Cards Title field in *Home Page → Slice zone → CTA Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.body[].cta_cards.primary.cta_cards_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_cards_title: prismic.RichTextField;
	
	/**
	 * CTA Explainer Text field in *Home Page → Slice zone → CTA Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.body[].cta_cards.primary.cta_explainer_text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_explainer_text: prismic.RichTextField;
}

/**
 * Item content in *Home Page → Slice zone → CTA Cards → Items*
 */
export interface HomePageDocumentDataBodyCtaCardsSliceItem {
	/**
	 * CTA Background field in *Home Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.body[].cta_cards.items.cta_background
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	cta_background: prismic.ImageField<never>;
	
	/**
	 * Card Title field in *Home Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.body[].cta_cards.items.card_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	card_title: prismic.RichTextField;
	
	/**
	 * Card Description field in *Home Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.body[].cta_cards.items.card_description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	card_description: prismic.RichTextField;
	
	/**
	 * CTA Text field in *Home Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.body[].cta_cards.items.cta_text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_text: prismic.RichTextField;
	
	/**
	 * CTA Internal Link field in *Home Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: /page
	 * - **API ID Path**: home_page.body[].cta_cards.items.cta_internal_link
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	cta_internal_link: prismic.KeyTextField;
	
	/**
	 * CTA Link field in *Home Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.body[].cta_cards.items.cta_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Slice for *Home Page → Slice zone*
 */
export type HomePageDocumentDataBodyCtaCardsSlice = prismic.Slice<"cta_cards", Simplify<HomePageDocumentDataBodyCtaCardsSlicePrimary>, Simplify<HomePageDocumentDataBodyCtaCardsSliceItem>>

/**
 * Primary content in *Home Page → Slice zone → Text → Primary*
 */
export interface HomePageDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Home Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: home_page.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Home Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: home_page.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Home Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: home_page.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Home Page → Slice zone*
 */
export type HomePageDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<HomePageDocumentDataBodyTextSlicePrimary>, never>

type HomePageDocumentDataBodySlice = HomePageDocumentDataBodyCtaCardsSlice | HomePageDocumentDataBodyTextSlice

/**
 * Content for Home Page documents
 */
interface HomePageDocumentData {
	/**
	 * Banner field in *Home Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.banner
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	banner: prismic.ImageField<never>;
	
	/**
	 * Title field in *Home Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: SIMBS
	 * - **API ID Path**: home_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Home Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: We Do things
	 * - **API ID Path**: home_page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * CTA Text field in *Home Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Become a Member
	 * - **API ID Path**: home_page.cta_text
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_text: prismic.RichTextField;
	
	/**
	 * CTA Link field in *Home Page*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: https://www.joinit.org/
	 * - **API ID Path**: home_page.cta_link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Sponsors Title field in *Home Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.sponsors_title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	sponsors_title: prismic.RichTextField;
	
	/**
	 * Slice zone field in *Home Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<HomePageDocumentDataBodySlice>;
}

/**
 * Home Page document from Prismic
 *
 * - **API ID**: `home_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomePageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomePageDocumentData>, "home_page", Lang>;

/**
 * Primary content in *Membership Page → Slice zone → Image with Caption → Primary*
 */
export interface MembershipPageDocumentDataBodyImageWithCaptionSlicePrimary {
	/**
	 * Image field in *Membership Page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].image_with_caption.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image Caption field in *Membership Page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Image Caption...
	 * - **API ID Path**: membership_page.body[].image_with_caption.primary.image_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	image_caption: prismic.RichTextField;
}

/**
 * Slice for *Membership Page → Slice zone*
 */
export type MembershipPageDocumentDataBodyImageWithCaptionSlice = prismic.Slice<"image_with_caption", Simplify<MembershipPageDocumentDataBodyImageWithCaptionSlicePrimary>, never>

/**
 * Primary content in *Membership Page → Slice zone → Text → Primary*
 */
export interface MembershipPageDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Membership Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: membership_page.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Membership Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: membership_page.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Membership Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: membership_page.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Membership Page → Slice zone*
 */
export type MembershipPageDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<MembershipPageDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *Membership Page → Slice zone → Media → Primary*
 */
export interface MembershipPageDocumentDataBodyMediaSlicePrimary {
	/**
	 * Media Title field in *Membership Page → Slice zone → Media → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Media Title (optional)
	 * - **API ID Path**: membership_page.body[].media.primary.media_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	media_title: prismic.RichTextField;
	
	/**
	 * Media Link field in *Membership Page → Slice zone → Media → Primary*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].media.primary.media_link
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	media_link: prismic.EmbedField
	
	/**
	 * Media Caption field in *Membership Page → Slice zone → Media → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Media Caption (optional)
	 * - **API ID Path**: membership_page.body[].media.primary.media_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	media_caption: prismic.RichTextField;
}

/**
 * Slice for *Membership Page → Slice zone*
 */
export type MembershipPageDocumentDataBodyMediaSlice = prismic.Slice<"media", Simplify<MembershipPageDocumentDataBodyMediaSlicePrimary>, never>

/**
 * Primary content in *Membership Page → Slice zone → CTA Cards → Primary*
 */
export interface MembershipPageDocumentDataBodyCtaCardsSlicePrimary {
	/**
	 * CTA Cards Title field in *Membership Page → Slice zone → CTA Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].cta_cards.primary.cta_cards_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_cards_title: prismic.RichTextField;
	
	/**
	 * CTA Explainer Text field in *Membership Page → Slice zone → CTA Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].cta_cards.primary.cta_explainer_text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_explainer_text: prismic.RichTextField;
}

/**
 * Item content in *Membership Page → Slice zone → CTA Cards → Items*
 */
export interface MembershipPageDocumentDataBodyCtaCardsSliceItem {
	/**
	 * CTA Background field in *Membership Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].cta_cards.items.cta_background
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	cta_background: prismic.ImageField<never>;
	
	/**
	 * Card Title field in *Membership Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].cta_cards.items.card_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	card_title: prismic.RichTextField;
	
	/**
	 * Card Description field in *Membership Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].cta_cards.items.card_description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	card_description: prismic.RichTextField;
	
	/**
	 * CTA Text field in *Membership Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].cta_cards.items.cta_text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_text: prismic.RichTextField;
	
	/**
	 * CTA Internal Link field in *Membership Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: /page
	 * - **API ID Path**: membership_page.body[].cta_cards.items.cta_internal_link
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	cta_internal_link: prismic.KeyTextField;
	
	/**
	 * CTA Link field in *Membership Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].cta_cards.items.cta_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Slice for *Membership Page → Slice zone*
 */
export type MembershipPageDocumentDataBodyCtaCardsSlice = prismic.Slice<"cta_cards", Simplify<MembershipPageDocumentDataBodyCtaCardsSlicePrimary>, Simplify<MembershipPageDocumentDataBodyCtaCardsSliceItem>>

type MembershipPageDocumentDataBodySlice = MembershipPageDocumentDataBodyImageWithCaptionSlice | MembershipPageDocumentDataBodyTextSlice | MembershipPageDocumentDataBodyMediaSlice | MembershipPageDocumentDataBodyCtaCardsSlice

/**
 * Content for Membership Page documents
 */
interface MembershipPageDocumentData {
	/**
	 * Title field in *Membership Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Membership
	 * - **API ID Path**: membership_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Membership Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Memberships Are Cool
	 * - **API ID Path**: membership_page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Image field in *Membership Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Description field in *Membership Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Disclaimer field in *Membership Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.disclaimer
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	disclaimer: prismic.RichTextField;
	
	/**
	 * Slice zone field in *Membership Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<MembershipPageDocumentDataBodySlice>;
}

/**
 * Membership Page document from Prismic
 *
 * - **API ID**: `membership_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type MembershipPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<MembershipPageDocumentData>, "membership_page", Lang>;

/**
 * Item in *Navigation → NavTo*
 */
export interface NavigationDocumentDataNavtoItem {
	/**
	 * Page Name field in *Navigation → NavTo*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Page
	 * - **API ID Path**: navigation.navto[].page_name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	page_name: prismic.KeyTextField;
	
	/**
	 * page field in *Navigation → NavTo*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: /page
	 * - **API ID Path**: navigation.navto[].page
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	page: prismic.KeyTextField;
}

/**
 * Content for Navigation documents
 */
interface NavigationDocumentData {
	/**
	 * logo field in *Navigation*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation.logo
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	logo: prismic.ImageField<never>;
	
	/**
	 * NavTo field in *Navigation*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation.navto[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	navto: prismic.GroupField<Simplify<NavigationDocumentDataNavtoItem>>;
}

/**
 * Navigation document from Prismic
 *
 * - **API ID**: `navigation`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type NavigationDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<NavigationDocumentData>, "navigation", Lang>;

/**
 * Item in *Post → Categories*
 */
export interface PostDocumentDataCategoriesItem {
	/**
	 * Category field in *Post → Categories*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: Category
	 * - **API ID Path**: post.categories[].category
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: prismic.ContentRelationshipField<"blog_post_category">;
}

/**
 * Primary content in *Post → Slice zone → Image with Caption → Primary*
 */
export interface PostDocumentDataBodyImageWithCaptionSlicePrimary {
	/**
	 * Image field in *Post → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.body[].image_with_caption.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image Caption field in *Post → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Image Caption...
	 * - **API ID Path**: post.body[].image_with_caption.primary.image_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	image_caption: prismic.RichTextField;
}

/**
 * Slice for *Post → Slice zone*
 */
export type PostDocumentDataBodyImageWithCaptionSlice = prismic.Slice<"image_with_caption", Simplify<PostDocumentDataBodyImageWithCaptionSlicePrimary>, never>

/**
 * Primary content in *Post → Slice zone → Media → Primary*
 */
export interface PostDocumentDataBodyMediaSlicePrimary {
	/**
	 * Media Title field in *Post → Slice zone → Media → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Media Title (optional)
	 * - **API ID Path**: post.body[].media.primary.media_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	media_title: prismic.RichTextField;
	
	/**
	 * Media Link field in *Post → Slice zone → Media → Primary*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.body[].media.primary.media_link
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	media_link: prismic.EmbedField
	
	/**
	 * Media Caption field in *Post → Slice zone → Media → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Media Caption (optional)
	 * - **API ID Path**: post.body[].media.primary.media_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	media_caption: prismic.RichTextField;
}

/**
 * Slice for *Post → Slice zone*
 */
export type PostDocumentDataBodyMediaSlice = prismic.Slice<"media", Simplify<PostDocumentDataBodyMediaSlicePrimary>, never>

/**
 * Primary content in *Post → Slice zone → Call to Action → Primary*
 */
export interface PostDocumentDataBodyCallToActionSlicePrimary {
	/**
	 * CTA Title field in *Post → Slice zone → Call to Action → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Go Here for More
	 * - **API ID Path**: post.body[].call_to_action.primary.cta_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_title: prismic.RichTextField;
	
	/**
	 * CTA Link field in *Post → Slice zone → Call to Action → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: https://my-link-to-a-website.com
	 * - **API ID Path**: post.body[].call_to_action.primary.cta_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Slice for *Post → Slice zone*
 */
export type PostDocumentDataBodyCallToActionSlice = prismic.Slice<"call_to_action", Simplify<PostDocumentDataBodyCallToActionSlicePrimary>, never>

/**
 * Primary content in *Post → Slice zone → Pull Quote → Primary*
 */
export interface PostDocumentDataBodyPullQuoteSlicePrimary {
	/**
	 * Quote field in *Post → Slice zone → Pull Quote → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Post Quote...
	 * - **API ID Path**: post.body[].pull_quote.primary.quote
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	quote: prismic.RichTextField;
}

/**
 * Slice for *Post → Slice zone*
 */
export type PostDocumentDataBodyPullQuoteSlice = prismic.Slice<"pull_quote", Simplify<PostDocumentDataBodyPullQuoteSlicePrimary>, never>

/**
 * Primary content in *Post → Slice zone → Text → Primary*
 */
export interface PostDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Post → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: post.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Post → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: post.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Post → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: post.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Post → Slice zone*
 */
export type PostDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<PostDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *Post → Slice zone → Text with Embed → Primary*
 */
export interface PostDocumentDataBodyTextWithEmbedSlicePrimary {
	/**
	 * anchor field in *Post → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: post.body[].text_with_embed.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Post → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: post.body[].text_with_embed.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Raw Embed field in *Post → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: <html>...
	 * - **API ID Path**: post.body[].text_with_embed.primary.raw_embed
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	raw_embed: prismic.RichTextField;
	
	/**
	 * text field in *Post → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: post.body[].text_with_embed.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Post → Slice zone*
 */
export type PostDocumentDataBodyTextWithEmbedSlice = prismic.Slice<"text_with_embed", Simplify<PostDocumentDataBodyTextWithEmbedSlicePrimary>, never>

/**
 * Primary content in *Post → Slice zone → Team → Primary*
 */
export interface PostDocumentDataBodyTeamSlicePrimary {
	/**
	 * Team Section field in *Post → Slice zone → Team → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Management
	 * - **API ID Path**: post.body[].team.primary.team_section
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	team_section: prismic.RichTextField;
}

/**
 * Item content in *Post → Slice zone → Team → Items*
 */
export interface PostDocumentDataBodyTeamSliceItem {
	/**
	 * First and LastName field in *Post → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: John Doe
	 * - **API ID Path**: post.body[].team.items.first_and_lastname
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	first_and_lastname: prismic.RichTextField;
	
	/**
	 * Position field in *Post → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Trail Director
	 * - **API ID Path**: post.body[].team.items.position
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	position: prismic.RichTextField;
	
	/**
	 * email field in *Post → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: position@simbs.com
	 * - **API ID Path**: post.body[].team.items.email
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;
	
	/**
	 * description field in *Post → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Description of position
	 * - **API ID Path**: post.body[].team.items.description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Portrait field in *Post → Slice zone → Team → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.body[].team.items.portrait
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	portrait: prismic.ImageField<"Mobile">;
}

/**
 * Slice for *Post → Slice zone*
 */
export type PostDocumentDataBodyTeamSlice = prismic.Slice<"team", Simplify<PostDocumentDataBodyTeamSlicePrimary>, Simplify<PostDocumentDataBodyTeamSliceItem>>

type PostDocumentDataBodySlice = PostDocumentDataBodyImageWithCaptionSlice | PostDocumentDataBodyMediaSlice | PostDocumentDataBodyCallToActionSlice | PostDocumentDataBodyPullQuoteSlice | PostDocumentDataBodyTextSlice | PostDocumentDataBodyTextWithEmbedSlice | PostDocumentDataBodyTeamSlice

/**
 * Content for Post documents
 */
interface PostDocumentData {
	/**
	 * Title field in *Post*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Post Title
	 * - **API ID Path**: post.title
	 * - **Tab**: Blog Post
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Date field in *Post*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.date
	 * - **Tab**: Blog Post
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	date: prismic.DateField;
	
	/**
	 * Author field in *Post*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: Jane Doe
	 * - **API ID Path**: post.author
	 * - **Tab**: Blog Post
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	author: prismic.ContentRelationshipField<"author">;
	
	/**
	 * Banner field in *Post*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.banner
	 * - **Tab**: Blog Post
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	banner: prismic.ImageField<never>;
	
	/**
	 * Categories field in *Post*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.categories[]
	 * - **Tab**: Blog Post
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	categories: prismic.GroupField<Simplify<PostDocumentDataCategoriesItem>>;
	
	/**
	 * SEO Keywords field in *Post*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: SIMBS, mtb, mountain, biking, vancouver, island, ...
	 * - **API ID Path**: post.seo_keywords
	 * - **Tab**: Blog Post
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	seo_keywords: prismic.KeyTextField;
	
	/**
	 * Short Description field in *Post*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 160 Character Description for Social Media and SEO
	 * - **API ID Path**: post.seo_description
	 * - **Tab**: Blog Post
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	seo_description: prismic.KeyTextField;
	
	/**
	 * Slice zone field in *Post*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.body[]
	 * - **Tab**: Blog Post
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<PostDocumentDataBodySlice>;
}

/**
 * Post document from Prismic
 *
 * - **API ID**: `post`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PostDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PostDocumentData>, "post", Lang>;

/**
 * Item in *Sponsors → Sponsor*
 */
export interface SponsorsDocumentDataSponsorItem {
	/**
	 * Logo field in *Sponsors → Sponsor*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsors.sponsor[].logo
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	logo: prismic.ImageField<never>;
	
	/**
	 * Name field in *Sponsors → Sponsor*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsors.sponsor[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Link field in *Sponsors → Sponsor*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsors.sponsor[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Tier field in *Sponsors → Sponsor*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsors.sponsor[].tier
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	tier: prismic.SelectField<"Double Black Diamond" | "Black Diamond" | "Blue Square" | "Green Circle">;
}

/**
 * Content for Sponsors documents
 */
interface SponsorsDocumentData {
	/**
	 * Sponsor field in *Sponsors*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsors.sponsor[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	sponsor: prismic.GroupField<Simplify<SponsorsDocumentDataSponsorItem>>;
}

/**
 * Sponsors document from Prismic
 *
 * - **API ID**: `sponsors`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SponsorsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SponsorsDocumentData>, "sponsors", Lang>;

/**
 * Content for Territorial Acknowledgement documents
 */
interface TerritorialAcknowledgementDocumentData {
	/**
	 * text field in *Territorial Acknowledgement*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: territorial_acknowledgement.text
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Territorial Acknowledgement document from Prismic
 *
 * - **API ID**: `territorial_acknowledgement`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TerritorialAcknowledgementDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<TerritorialAcknowledgementDocumentData>, "territorial_acknowledgement", Lang>;

/**
 * Primary content in *Trails Page → Slice zone → Text → Primary*
 */
export interface TrailsPageDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Trails Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: trails_page.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Trails Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: trails_page.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Trails Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: trails_page.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Trails Page → Slice zone*
 */
export type TrailsPageDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<TrailsPageDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *Trails Page → Slice zone → Text with Embed → Primary*
 */
export interface TrailsPageDocumentDataBodyTextWithEmbedSlicePrimary {
	/**
	 * anchor field in *Trails Page → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: trails_page.body[].text_with_embed.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Trails Page → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: trails_page.body[].text_with_embed.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Raw Embed field in *Trails Page → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: <html>...
	 * - **API ID Path**: trails_page.body[].text_with_embed.primary.raw_embed
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	raw_embed: prismic.RichTextField;
	
	/**
	 * text field in *Trails Page → Slice zone → Text with Embed → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: trails_page.body[].text_with_embed.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Trails Page → Slice zone*
 */
export type TrailsPageDocumentDataBodyTextWithEmbedSlice = prismic.Slice<"text_with_embed", Simplify<TrailsPageDocumentDataBodyTextWithEmbedSlicePrimary>, never>

type TrailsPageDocumentDataBodySlice = TrailsPageDocumentDataBodyTextSlice | TrailsPageDocumentDataBodyTextWithEmbedSlice

/**
 * Content for Trails Page documents
 */
interface TrailsPageDocumentData {
	/**
	 * Title field in *Trails Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Trails
	 * - **API ID Path**: trails_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Trails Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: We Ride Trails
	 * - **API ID Path**: trails_page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Image field in *Trails Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trails_page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Description field in *Trails Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trails_page.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Slice zone field in *Trails Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trails_page.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<TrailsPageDocumentDataBodySlice>;
}

/**
 * Trails Page document from Prismic
 *
 * - **API ID**: `trails_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TrailsPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<TrailsPageDocumentData>, "trails_page", Lang>;

export type AllDocumentTypes = AboutPageDocument | AdvocacyPageDocument | AnnouncementBannerDocument | AuthorDocument | BlogHomeDocument | BlogPostCategoryDocument | EventsPageDocument | HomePageDocument | MembershipPageDocument | NavigationDocument | PostDocument | SponsorsDocument | TerritorialAcknowledgementDocument | TrailsPageDocument;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			AboutPageDocument,
			AboutPageDocumentData,
			AboutPageDocumentDataBodyTextSlicePrimary,
			AboutPageDocumentDataBodyTeamSlicePrimary,
			AboutPageDocumentDataBodyTeamSliceItem,
			AboutPageDocumentDataBodyInfoPanelSlicePrimary,
			AboutPageDocumentDataBodyInfoPanelSliceItem,
			AboutPageDocumentDataBodySlice,
			AdvocacyPageDocument,
			AdvocacyPageDocumentData,
			AdvocacyPageDocumentDataBodyTextSlicePrimary,
			AdvocacyPageDocumentDataBodyInfoPanelSlicePrimary,
			AdvocacyPageDocumentDataBodyInfoPanelSliceItem,
			AdvocacyPageDocumentDataBodyPullQuoteSlicePrimary,
			AdvocacyPageDocumentDataBodySlice,
			AnnouncementBannerDocument,
			AnnouncementBannerDocumentData,
			AuthorDocument,
			AuthorDocumentData,
			BlogHomeDocument,
			BlogHomeDocumentData,
			BlogPostCategoryDocument,
			BlogPostCategoryDocumentData,
			EventsPageDocument,
			EventsPageDocumentData,
			EventsPageDocumentDataBodyTextSlicePrimary,
			EventsPageDocumentDataBodyTextWithEmbedSlicePrimary,
			EventsPageDocumentDataBodySlice,
			HomePageDocument,
			HomePageDocumentData,
			HomePageDocumentDataBodyCtaCardsSlicePrimary,
			HomePageDocumentDataBodyCtaCardsSliceItem,
			HomePageDocumentDataBodyTextSlicePrimary,
			HomePageDocumentDataBodySlice,
			MembershipPageDocument,
			MembershipPageDocumentData,
			MembershipPageDocumentDataBodyImageWithCaptionSlicePrimary,
			MembershipPageDocumentDataBodyTextSlicePrimary,
			MembershipPageDocumentDataBodyMediaSlicePrimary,
			MembershipPageDocumentDataBodyCtaCardsSlicePrimary,
			MembershipPageDocumentDataBodyCtaCardsSliceItem,
			MembershipPageDocumentDataBodySlice,
			NavigationDocument,
			NavigationDocumentData,
			NavigationDocumentDataNavtoItem,
			PostDocument,
			PostDocumentData,
			PostDocumentDataCategoriesItem,
			PostDocumentDataBodyImageWithCaptionSlicePrimary,
			PostDocumentDataBodyMediaSlicePrimary,
			PostDocumentDataBodyCallToActionSlicePrimary,
			PostDocumentDataBodyPullQuoteSlicePrimary,
			PostDocumentDataBodyTextSlicePrimary,
			PostDocumentDataBodyTextWithEmbedSlicePrimary,
			PostDocumentDataBodyTeamSlicePrimary,
			PostDocumentDataBodyTeamSliceItem,
			PostDocumentDataBodySlice,
			SponsorsDocument,
			SponsorsDocumentData,
			SponsorsDocumentDataSponsorItem,
			TerritorialAcknowledgementDocument,
			TerritorialAcknowledgementDocumentData,
			TrailsPageDocument,
			TrailsPageDocumentData,
			TrailsPageDocumentDataBodyTextSlicePrimary,
			TrailsPageDocumentDataBodyTextWithEmbedSlicePrimary,
			TrailsPageDocumentDataBodySlice,
			AllDocumentTypes
		}
	}
}
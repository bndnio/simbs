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

type AboutPageDocumentDataBodySlice = AboutPageDocumentDataBodyTextSlice | AboutPageDocumentDataBodyTeamSlice | InfoPanelSlice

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
 * Content for Acknowledgements documents
 */
interface AcknowledgementsDocumentData {
	/**
	 * Acknowledgements field in *Acknowledgements*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: acknowledgements.acknowledgements
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	acknowledgements: prismic.RichTextField;
}

/**
 * Acknowledgements document from Prismic
 *
 * - **API ID**: `acknowledgements`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AcknowledgementsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<AcknowledgementsDocumentData>, "acknowledgements", Lang>;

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
	 * show_banner field in *Announcement Banner*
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
	 * message field in *Announcement Banner*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: announcement message
	 * - **API ID Path**: announcement_banner.message
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	message: prismic.RichTextField;
	
	/**
	 * link field in *Announcement Banner*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: link when clicked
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
 * Content for News Home documents
 */
interface BlogHomeDocumentData {
	/**
	 * Title field in *News Home*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Blog
	 * - **API ID Path**: blog_home.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *News Home*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: News About Things
	 * - **API ID Path**: blog_home.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Image field in *News Home*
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
 * News Home document from Prismic
 *
 * - **API ID**: `blog_home`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type BlogHomeDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<BlogHomeDocumentData>, "blog_home", Lang>;

/**
 * Content for Post Category documents
 */
interface BlogPostCategoryDocumentData {
	/**
	 * Category Name field in *Post Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: News
	 * - **API ID Path**: blog_post_category.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Description field in *Post Category*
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
 * Post Category document from Prismic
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

type HomePageDocumentDataBodySlice = CtaCardsSlice | TextSlice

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
	 * Newsletter Signup field in *Home Page*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.newsletter_signup
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	newsletter_signup: prismic.EmbedField
	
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

/**
 * Primary content in *Membership Page → Slice zone → Banner with caption → Primary*
 */
export interface MembershipPageDocumentDataBodyBannerWithCaptionSlicePrimary {
	/**
	 * Image Banner field in *Membership Page → Slice zone → Banner with caption → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: membership_page.body[].banner_with_caption.primary.image_banner
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image_banner: prismic.ImageField<never>;
	
	/**
	 * Title Of banner field in *Membership Page → Slice zone → Banner with caption → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: My title of banner
	 * - **API ID Path**: membership_page.body[].banner_with_caption.primary.title_of_banner
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title_of_banner: prismic.RichTextField;
	
	/**
	 * Description field in *Membership Page → Slice zone → Banner with caption → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: My description
	 * - **API ID Path**: membership_page.body[].banner_with_caption.primary.description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Button label field in *Membership Page → Slice zone → Banner with caption → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Click Here
	 * - **API ID Path**: membership_page.body[].banner_with_caption.primary.button_label
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	button_label: prismic.RichTextField;
	
	/**
	 * Button Link field in *Membership Page → Slice zone → Banner with caption → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: Select the link
	 * - **API ID Path**: membership_page.body[].banner_with_caption.primary.button_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Slice for *Membership Page → Slice zone*
 */
export type MembershipPageDocumentDataBodyBannerWithCaptionSlice = prismic.Slice<"banner_with_caption", Simplify<MembershipPageDocumentDataBodyBannerWithCaptionSlicePrimary>, never>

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
	 * - **API ID Path**: membership_page.body[].image_with_caption.primary.iamge_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	iamge_caption: prismic.RichTextField;
}

/**
 * Slice for *Membership Page → Slice zone*
 */
export type MembershipPageDocumentDataBodyImageWithCaptionSlice = prismic.Slice<"image_with_caption", Simplify<MembershipPageDocumentDataBodyImageWithCaptionSlicePrimary>, never>

type MembershipPageDocumentDataBodySlice = MembershipPageDocumentDataBodyTextSlice | MembershipPageDocumentDataBodyMediaSlice | MembershipPageDocumentDataBodyCtaCardsSlice | MembershipPageDocumentDataBodyBannerWithCaptionSlice | MembershipPageDocumentDataBodyImageWithCaptionSlice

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

type PageDocumentDataSlicesSlice = TextSlice | TextWithEmbedSlice | ImageWithCaptionSlice | MediaSlice | CallToActionSlice | PullQuoteSlice | TeamSlice | InfoPanelSlice | CtaCardsSlice | PostListSlice

/**
 * Content for Page documents
 */
interface PageDocumentData {
	/**
	 * Title field in *Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: About Us
	 * - **API ID Path**: page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: We Do Things
	 * - **API ID Path**: page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Image field in *Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Description field in *Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Page document from Prismic
 *
 * - **API ID**: `page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PageDocumentData>, "page", Lang>;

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

type PostDocumentDataBodySlice = ImageWithCaptionSlice | MediaSlice | CallToActionSlice | PullQuoteSlice | TextSlice | TextWithEmbedSlice | TeamSlice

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
 * Primary content in *Sponsorship Page → Slice zone → CTA Cards → Primary*
 */
export interface SponsorshipPageDocumentDataBodyCtaCardsSlicePrimary {
	/**
	 * CTA Cards Title field in *Sponsorship Page → Slice zone → CTA Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].cta_cards.primary.cta_cards_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_cards_title: prismic.RichTextField;
	
	/**
	 * CTA Explainer Text field in *Sponsorship Page → Slice zone → CTA Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].cta_cards.primary.cta_explainer_text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_explainer_text: prismic.RichTextField;
}

/**
 * Item content in *Sponsorship Page → Slice zone → CTA Cards → Items*
 */
export interface SponsorshipPageDocumentDataBodyCtaCardsSliceItem {
	/**
	 * CTA Background field in *Sponsorship Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].cta_cards.items.cta_background
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	cta_background: prismic.ImageField<never>;
	
	/**
	 * Card Title field in *Sponsorship Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].cta_cards.items.card_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	card_title: prismic.RichTextField;
	
	/**
	 * Card Description field in *Sponsorship Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].cta_cards.items.card_description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	card_description: prismic.RichTextField;
	
	/**
	 * CTA Text field in *Sponsorship Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].cta_cards.items.cta_text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_text: prismic.RichTextField;
	
	/**
	 * CTA Internal Link field in *Sponsorship Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: /page
	 * - **API ID Path**: sponsorship_page.body[].cta_cards.items.cta_internal_link
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	cta_internal_link: prismic.KeyTextField;
	
	/**
	 * CTA Link field in *Sponsorship Page → Slice zone → CTA Cards → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].cta_cards.items.cta_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Slice for *Sponsorship Page → Slice zone*
 */
export type SponsorshipPageDocumentDataBodyCtaCardsSlice = prismic.Slice<"cta_cards", Simplify<SponsorshipPageDocumentDataBodyCtaCardsSlicePrimary>, Simplify<SponsorshipPageDocumentDataBodyCtaCardsSliceItem>>

/**
 * Primary content in *Sponsorship Page → Slice zone → Info Panel → Primary*
 */
export interface SponsorshipPageDocumentDataBodyInfoPanelSlicePrimary {
	/**
	 * Info Title field in *Sponsorship Page → Slice zone → Info Panel → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].info_panel.primary.info_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_title: prismic.RichTextField;
}

/**
 * Item content in *Sponsorship Page → Slice zone → Info Panel → Items*
 */
export interface SponsorshipPageDocumentDataBodyInfoPanelSliceItem {
	/**
	 * Info Image field in *Sponsorship Page → Slice zone → Info Panel → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].info_panel.items.info_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	info_image: prismic.ImageField<never>;
	
	/**
	 * Info Slogan field in *Sponsorship Page → Slice zone → Info Panel → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].info_panel.items.info_slogan
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_slogan: prismic.RichTextField;
	
	/**
	 * Info Description field in *Sponsorship Page → Slice zone → Info Panel → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].info_panel.items.info_description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_description: prismic.RichTextField;
}

/**
 * Slice for *Sponsorship Page → Slice zone*
 */
export type SponsorshipPageDocumentDataBodyInfoPanelSlice = prismic.Slice<"info_panel", Simplify<SponsorshipPageDocumentDataBodyInfoPanelSlicePrimary>, Simplify<SponsorshipPageDocumentDataBodyInfoPanelSliceItem>>

/**
 * Primary content in *Sponsorship Page → Slice zone → Text → Primary*
 */
export interface SponsorshipPageDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Sponsorship Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: sponsorship_page.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Sponsorship Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: sponsorship_page.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Sponsorship Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: sponsorship_page.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Sponsorship Page → Slice zone*
 */
export type SponsorshipPageDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<SponsorshipPageDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *Sponsorship Page → Slice zone → Image with Caption → Primary*
 */
export interface SponsorshipPageDocumentDataBodyImageWithCaptionSlicePrimary {
	/**
	 * Image field in *Sponsorship Page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[].image_with_caption.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image Caption field in *Sponsorship Page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Image Caption...
	 * - **API ID Path**: sponsorship_page.body[].image_with_caption.primary.iamge_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	iamge_caption: prismic.RichTextField;
}

/**
 * Slice for *Sponsorship Page → Slice zone*
 */
export type SponsorshipPageDocumentDataBodyImageWithCaptionSlice = prismic.Slice<"image_with_caption", Simplify<SponsorshipPageDocumentDataBodyImageWithCaptionSlicePrimary>, never>

/**
 * Primary content in *Sponsorship Page → Slice zone → Sponsors Card List → Primary*
 */
export interface SponsorshipPageDocumentDataBodySponsorsCardListSlicePrimary {
	/**
	 * Anchor field in *Sponsorship Page → Slice zone → Sponsors Card List → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: double_black_diamond
	 * - **API ID Path**: sponsorship_page.body[].sponsors_card_list.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * Sponsors Card list Title field in *Sponsorship Page → Slice zone → Sponsors Card List → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Double Black Diamond Sponsors
	 * - **API ID Path**: sponsorship_page.body[].sponsors_card_list.primary.sponsors_card_list_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	sponsors_card_list_title: prismic.RichTextField;
	
	/**
	 * Tier field in *Sponsorship Page → Slice zone → Sponsors Card List → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: Sponsor Tier
	 * - **API ID Path**: sponsorship_page.body[].sponsors_card_list.primary.tier
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	tier: prismic.SelectField<"Double Black Diamond" | "Black Diamond" | "Blue Square" | "Green Circle">;
}

/**
 * Slice for *Sponsorship Page → Slice zone*
 */
export type SponsorshipPageDocumentDataBodySponsorsCardListSlice = prismic.Slice<"sponsors_card_list", Simplify<SponsorshipPageDocumentDataBodySponsorsCardListSlicePrimary>, never>

type SponsorshipPageDocumentDataBodySlice = SponsorshipPageDocumentDataBodyCtaCardsSlice | SponsorshipPageDocumentDataBodyInfoPanelSlice | SponsorshipPageDocumentDataBodyTextSlice | SponsorshipPageDocumentDataBodyImageWithCaptionSlice | SponsorshipPageDocumentDataBodySponsorsCardListSlice

/**
 * Content for Sponsorship Page documents
 */
interface SponsorshipPageDocumentData {
	/**
	 * Title field in *Sponsorship Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Sponsors
	 * - **API ID Path**: sponsorship_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Sponsorship Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: These people are great
	 * - **API ID Path**: sponsorship_page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Image field in *Sponsorship Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Description field in *Sponsorship Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Slice zone field in *Sponsorship Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sponsorship_page.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<SponsorshipPageDocumentDataBodySlice>;
}

/**
 * Sponsorship Page document from Prismic
 *
 * - **API ID**: `sponsorship_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SponsorshipPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SponsorshipPageDocumentData>, "sponsorship_page", Lang>;

/**
 * Primary content in *Tenner Page → Slice zone → Text → Primary*
 */
export interface TennerPageDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Tenner Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: tenner_page.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Tenner Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: tenner_page.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Tenner Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: tenner_page.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Tenner Page → Slice zone*
 */
export type TennerPageDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<TennerPageDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *Tenner Page → Slice zone → Image with Caption → Primary*
 */
export interface TennerPageDocumentDataBodyImageWithCaptionSlicePrimary {
	/**
	 * Image field in *Tenner Page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tenner_page.body[].image_with_caption.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image Caption field in *Tenner Page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Image Caption...
	 * - **API ID Path**: tenner_page.body[].image_with_caption.primary.image_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	image_caption: prismic.RichTextField;
}

/**
 * Slice for *Tenner Page → Slice zone*
 */
export type TennerPageDocumentDataBodyImageWithCaptionSlice = prismic.Slice<"image_with_caption", Simplify<TennerPageDocumentDataBodyImageWithCaptionSlicePrimary>, never>

type TennerPageDocumentDataBodySlice = TennerPageDocumentDataBodyTextSlice | TennerPageDocumentDataBodyImageWithCaptionSlice

/**
 * Content for Tenner Page documents
 */
interface TennerPageDocumentData {
	/**
	 * Title field in *Tenner Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Tenner
	 * - **API ID Path**: tenner_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Tenner Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Community Enduro Races
	 * - **API ID Path**: tenner_page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Slice zone field in *Tenner Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tenner_page.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<TennerPageDocumentDataBodySlice>;
}

/**
 * Tenner Page document from Prismic
 *
 * - **API ID**: `tenner_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TennerPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<TennerPageDocumentData>, "tenner_page", Lang>;

/**
 * Primary content in *Tenner Series Page → Slice zone → Text → Primary*
 */
export interface TennerSeriesDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Tenner Series Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: tenner_series.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Tenner Series Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: tenner_series.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Tenner Series Page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: tenner_series.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Tenner Series Page → Slice zone*
 */
export type TennerSeriesDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<TennerSeriesDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *Tenner Series Page → Slice zone → Image with Caption → Primary*
 */
export interface TennerSeriesDocumentDataBodyImageWithCaptionSlicePrimary {
	/**
	 * Image field in *Tenner Series Page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tenner_series.body[].image_with_caption.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image Caption field in *Tenner Series Page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Image Caption...
	 * - **API ID Path**: tenner_series.body[].image_with_caption.primary.image_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	image_caption: prismic.RichTextField;
}

/**
 * Slice for *Tenner Series Page → Slice zone*
 */
export type TennerSeriesDocumentDataBodyImageWithCaptionSlice = prismic.Slice<"image_with_caption", Simplify<TennerSeriesDocumentDataBodyImageWithCaptionSlicePrimary>, never>

type TennerSeriesDocumentDataBodySlice = TennerSeriesDocumentDataBodyTextSlice | TennerSeriesDocumentDataBodyImageWithCaptionSlice

/**
 * Content for Tenner Series Page documents
 */
interface TennerSeriesDocumentData {
	/**
	 * Title field in *Tenner Series Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Tenner Series
	 * - **API ID Path**: tenner_series.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Tenner Series Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Community Race Series
	 * - **API ID Path**: tenner_series.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Slice zone field in *Tenner Series Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tenner_series.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<TennerSeriesDocumentDataBodySlice>;
}

/**
 * Tenner Series Page document from Prismic
 *
 * - **API ID**: `tenner_series`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TennerSeriesDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<TennerSeriesDocumentData>, "tenner_series", Lang>;

/**
 * Primary content in *Tenner page → Slice zone → Text → Primary*
 */
export interface TennerSeriesPageDocumentDataBodyTextSlicePrimary {
	/**
	 * anchor field in *Tenner page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: tenner_series_page.body[].text.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Tenner page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: tenner_series_page.body[].text.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Tenner page → Slice zone → Text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: tenner_series_page.body[].text.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Slice for *Tenner page → Slice zone*
 */
export type TennerSeriesPageDocumentDataBodyTextSlice = prismic.Slice<"text", Simplify<TennerSeriesPageDocumentDataBodyTextSlicePrimary>, never>

/**
 * Primary content in *Tenner page → Slice zone → Media → Primary*
 */
export interface TennerSeriesPageDocumentDataBodyMediaSlicePrimary {
	/**
	 * Media Title field in *Tenner page → Slice zone → Media → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Media Title (optional)
	 * - **API ID Path**: tenner_series_page.body[].media.primary.media_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	media_title: prismic.RichTextField;
	
	/**
	 * Media Link field in *Tenner page → Slice zone → Media → Primary*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tenner_series_page.body[].media.primary.media_link
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	media_link: prismic.EmbedField
	
	/**
	 * Media Caption field in *Tenner page → Slice zone → Media → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Media Caption (optional)
	 * - **API ID Path**: tenner_series_page.body[].media.primary.media_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	media_caption: prismic.RichTextField;
}

/**
 * Slice for *Tenner page → Slice zone*
 */
export type TennerSeriesPageDocumentDataBodyMediaSlice = prismic.Slice<"media", Simplify<TennerSeriesPageDocumentDataBodyMediaSlicePrimary>, never>

/**
 * Primary content in *Tenner page → Slice zone → Image with Caption → Primary*
 */
export interface TennerSeriesPageDocumentDataBodyImageWithCaptionSlicePrimary {
	/**
	 * Image field in *Tenner page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tenner_series_page.body[].image_with_caption.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image Caption field in *Tenner page → Slice zone → Image with Caption → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Image Caption...
	 * - **API ID Path**: tenner_series_page.body[].image_with_caption.primary.image_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	image_caption: prismic.RichTextField;
}

/**
 * Slice for *Tenner page → Slice zone*
 */
export type TennerSeriesPageDocumentDataBodyImageWithCaptionSlice = prismic.Slice<"image_with_caption", Simplify<TennerSeriesPageDocumentDataBodyImageWithCaptionSlicePrimary>, never>

type TennerSeriesPageDocumentDataBodySlice = TennerSeriesPageDocumentDataBodyTextSlice | TennerSeriesPageDocumentDataBodyMediaSlice | TennerSeriesPageDocumentDataBodyImageWithCaptionSlice

/**
 * Content for Tenner page documents
 */
interface TennerSeriesPageDocumentData {
	/**
	 * title field in *Tenner page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Tenner
	 * - **API ID Path**: tenner_series_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * subtitle field in *Tenner page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Community Enduro Races
	 * - **API ID Path**: tenner_series_page.subtitle
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Slice zone field in *Tenner page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tenner_series_page.body[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	body: prismic.SliceZone<TennerSeriesPageDocumentDataBodySlice>;
}

/**
 * Tenner page document from Prismic
 *
 * - **API ID**: `tenner_series_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TennerSeriesPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<TennerSeriesPageDocumentData>, "tenner_series_page", Lang>;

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
	body: prismic.SliceZone<TrailsPageDocumentDataBodySlice>;/**
	 * Title field in *Trails Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: trails
	 * - **API ID Path**: trails_page.title1
	 * - **Tab**: Hartland
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title1: prismic.RichTextField;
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

export type AllDocumentTypes = AboutPageDocument | AcknowledgementsDocument | AdvocacyPageDocument | AnnouncementBannerDocument | AuthorDocument | BlogHomeDocument | BlogPostCategoryDocument | EventsPageDocument | HomePageDocument | MembershipPageDocument | NavigationDocument | PageDocument | PostDocument | SponsorsDocument | SponsorshipPageDocument | TennerPageDocument | TennerSeriesDocument | TennerSeriesPageDocument | TerritorialAcknowledgementDocument | TrailsPageDocument;

/**
 * Primary content in *CallToAction → Default → Primary*
 */
export interface CallToActionSliceDefaultPrimary {
	/**
	 * CTA Title field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Go Here for More
	 * - **API ID Path**: call_to_action.default.primary.cta_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_title: prismic.RichTextField;
	
	/**
	 * CTA Link field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: https://my-link-to-a-website.com
	 * - **API ID Path**: call_to_action.default.primary.cta_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for CallToAction Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CallToActionSliceDefaultPrimary>, never>;

/**
 * Slice variation for *CallToAction*
 */
type CallToActionSliceVariation = CallToActionSliceDefault

/**
 * CallToAction Shared Slice
 *
 * - **API ID**: `call_to_action`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSlice = prismic.SharedSlice<"call_to_action", CallToActionSliceVariation>;

/**
 * Primary content in *CtaCards → Default → Primary*
 */
export interface CtaCardsSliceDefaultPrimary {
	/**
	 * CTA Cards Title field in *CtaCards → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_cards.default.primary.cta_cards_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_cards_title: prismic.RichTextField;
	
	/**
	 * CTA Explainer Text field in *CtaCards → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_cards.default.primary.cta_explainer_text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_explainer_text: prismic.RichTextField;
}

/**
 * Primary content in *CtaCards → Items*
 */
export interface CtaCardsSliceDefaultItem {
	/**
	 * CTA Background field in *CtaCards → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_cards.items[].cta_background
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	cta_background: prismic.ImageField<never>;
	
	/**
	 * Card Title field in *CtaCards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_cards.items[].card_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	card_title: prismic.RichTextField;
	
	/**
	 * Card Description field in *CtaCards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_cards.items[].card_description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	card_description: prismic.RichTextField;
	
	/**
	 * CTA Text field in *CtaCards → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_cards.items[].cta_text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_text: prismic.RichTextField;
	
	/**
	 * CTA Internal Link field in *CtaCards → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: /page
	 * - **API ID Path**: cta_cards.items[].cta_internal_link
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	cta_internal_link: prismic.KeyTextField;
	
	/**
	 * CTA Link field in *CtaCards → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_cards.items[].cta_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for CtaCards Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CtaCardsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CtaCardsSliceDefaultPrimary>, Simplify<CtaCardsSliceDefaultItem>>;

/**
 * Slice variation for *CtaCards*
 */
type CtaCardsSliceVariation = CtaCardsSliceDefault

/**
 * CtaCards Shared Slice
 *
 * - **API ID**: `cta_cards`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CtaCardsSlice = prismic.SharedSlice<"cta_cards", CtaCardsSliceVariation>;

/**
 * Primary content in *ImageWithCaption → Default → Primary*
 */
export interface ImageWithCaptionSliceDefaultPrimary {
	/**
	 * Image field in *ImageWithCaption → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: image_with_caption.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image Caption field in *ImageWithCaption → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Image Caption...
	 * - **API ID Path**: image_with_caption.default.primary.image_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	image_caption: prismic.RichTextField;
}

/**
 * Default variation for ImageWithCaption Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ImageWithCaptionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ImageWithCaptionSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ImageWithCaption*
 */
type ImageWithCaptionSliceVariation = ImageWithCaptionSliceDefault

/**
 * ImageWithCaption Shared Slice
 *
 * - **API ID**: `image_with_caption`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ImageWithCaptionSlice = prismic.SharedSlice<"image_with_caption", ImageWithCaptionSliceVariation>;

/**
 * Primary content in *InfoPanel → Default → Primary*
 */
export interface InfoPanelSliceDefaultPrimary {
	/**
	 * Info Title field in *InfoPanel → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_panel.default.primary.info_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_title: prismic.RichTextField;
}

/**
 * Primary content in *InfoPanel → Items*
 */
export interface InfoPanelSliceDefaultItem {
	/**
	 * Info Image field in *InfoPanel → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_panel.items[].info_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	info_image: prismic.ImageField<never>;
	
	/**
	 * Info Slogan field in *InfoPanel → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_panel.items[].info_slogan
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_slogan: prismic.RichTextField;
	
	/**
	 * Info Description field in *InfoPanel → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_panel.items[].info_description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	info_description: prismic.RichTextField;
}

/**
 * Default variation for InfoPanel Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InfoPanelSliceDefault = prismic.SharedSliceVariation<"default", Simplify<InfoPanelSliceDefaultPrimary>, Simplify<InfoPanelSliceDefaultItem>>;

/**
 * Slice variation for *InfoPanel*
 */
type InfoPanelSliceVariation = InfoPanelSliceDefault

/**
 * InfoPanel Shared Slice
 *
 * - **API ID**: `info_panel`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InfoPanelSlice = prismic.SharedSlice<"info_panel", InfoPanelSliceVariation>;

/**
 * Primary content in *Media → Default → Primary*
 */
export interface MediaSliceDefaultPrimary {
	/**
	 * Media Title field in *Media → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Media Title (optional)
	 * - **API ID Path**: media.default.primary.media_title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	media_title: prismic.RichTextField;
	
	/**
	 * Media Link field in *Media → Default → Primary*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: media.default.primary.media_link
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	media_link: prismic.EmbedField
	
	/**
	 * Media Caption field in *Media → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Media Caption (optional)
	 * - **API ID Path**: media.default.primary.media_caption
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	media_caption: prismic.RichTextField;
}

/**
 * Default variation for Media Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MediaSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Media*
 */
type MediaSliceVariation = MediaSliceDefault

/**
 * Media Shared Slice
 *
 * - **API ID**: `media`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSlice = prismic.SharedSlice<"media", MediaSliceVariation>;

/**
 * Primary content in *Post List → Default → Primary*
 */
export interface PostListSliceDefaultPrimary {
	/**
	 * Heading field in *Post List → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Latest News
	 * - **API ID Path**: post_list.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Number of posts field in *Post List → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: Leave empty to show every post
	 * - **API ID Path**: post_list.default.primary.limit
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	limit: prismic.NumberField;
	
	/**
	 * Category filter field in *Post List → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: post_list.default.primary.show_category_filter
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_category_filter: prismic.BooleanField;
}

/**
 * Default variation for Post List Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PostListSliceDefault = prismic.SharedSliceVariation<"default", Simplify<PostListSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Post List*
 */
type PostListSliceVariation = PostListSliceDefault

/**
 * Post List Shared Slice
 *
 * - **API ID**: `post_list`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PostListSlice = prismic.SharedSlice<"post_list", PostListSliceVariation>;

/**
 * Primary content in *PullQuote → Default → Primary*
 */
export interface PullQuoteSliceDefaultPrimary {
	/**
	 * Quote field in *PullQuote → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Post Quote...
	 * - **API ID Path**: pull_quote.default.primary.quote
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	quote: prismic.RichTextField;
}

/**
 * Default variation for PullQuote Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PullQuoteSliceDefault = prismic.SharedSliceVariation<"default", Simplify<PullQuoteSliceDefaultPrimary>, never>;

/**
 * Slice variation for *PullQuote*
 */
type PullQuoteSliceVariation = PullQuoteSliceDefault

/**
 * PullQuote Shared Slice
 *
 * - **API ID**: `pull_quote`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PullQuoteSlice = prismic.SharedSlice<"pull_quote", PullQuoteSliceVariation>;

/**
 * Primary content in *Team → Default → Primary*
 */
export interface TeamSliceDefaultPrimary {
	/**
	 * Team Section field in *Team → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Management
	 * - **API ID Path**: team.default.primary.team_section
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	team_section: prismic.RichTextField;
}

/**
 * Primary content in *Team → Items*
 */
export interface TeamSliceDefaultItem {
	/**
	 * First and LastName field in *Team → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: John Doe
	 * - **API ID Path**: team.items[].first_and_lastname
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	first_and_lastname: prismic.RichTextField;
	
	/**
	 * Position field in *Team → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Design director
	 * - **API ID Path**: team.items[].position
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	position: prismic.RichTextField;
	
	/**
	 * email field in *Team → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: position@simbs.com
	 * - **API ID Path**: team.items[].email
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;
	
	/**
	 * description field in *Team → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Description of person / position
	 * - **API ID Path**: team.items[].description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Portrait field in *Team → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.items[].portrait
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	portrait: prismic.ImageField<"Mobile">;
}

/**
 * Default variation for Team Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TeamSliceDefaultPrimary>, Simplify<TeamSliceDefaultItem>>;

/**
 * Slice variation for *Team*
 */
type TeamSliceVariation = TeamSliceDefault

/**
 * Team Shared Slice
 *
 * - **API ID**: `team`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamSlice = prismic.SharedSlice<"team", TeamSliceVariation>;

/**
 * Primary content in *Text → Default → Primary*
 */
export interface TextSliceDefaultPrimary {
	/**
	 * anchor field in *Text → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: text.default.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *Text → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: text.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * text field in *Text → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: text.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Default variation for Text Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TextSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Text*
 */
type TextSliceVariation = TextSliceDefault

/**
 * Text Shared Slice
 *
 * - **API ID**: `text`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextSlice = prismic.SharedSlice<"text", TextSliceVariation>;

/**
 * Primary content in *TextWithEmbed → Default → Primary*
 */
export interface TextWithEmbedSliceDefaultPrimary {
	/**
	 * anchor field in *TextWithEmbed → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: anchor
	 * - **API ID Path**: text_with_embed.default.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * title field in *TextWithEmbed → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: text_with_embed.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Raw Embed field in *TextWithEmbed → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: <html>...
	 * - **API ID Path**: text_with_embed.default.primary.raw_embed
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	raw_embed: prismic.RichTextField;
	
	/**
	 * text field in *TextWithEmbed → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Text content here
	 * - **API ID Path**: text_with_embed.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Default variation for TextWithEmbed Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextWithEmbedSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TextWithEmbedSliceDefaultPrimary>, never>;

/**
 * Slice variation for *TextWithEmbed*
 */
type TextWithEmbedSliceVariation = TextWithEmbedSliceDefault

/**
 * TextWithEmbed Shared Slice
 *
 * - **API ID**: `text_with_embed`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextWithEmbedSlice = prismic.SharedSlice<"text_with_embed", TextWithEmbedSliceVariation>;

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
			AboutPageDocumentDataBodySlice,
			AcknowledgementsDocument,
			AcknowledgementsDocumentData,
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
			HomePageDocumentDataBodySlice,
			MembershipPageDocument,
			MembershipPageDocumentData,
			MembershipPageDocumentDataBodyTextSlicePrimary,
			MembershipPageDocumentDataBodyMediaSlicePrimary,
			MembershipPageDocumentDataBodyCtaCardsSlicePrimary,
			MembershipPageDocumentDataBodyCtaCardsSliceItem,
			MembershipPageDocumentDataBodyBannerWithCaptionSlicePrimary,
			MembershipPageDocumentDataBodyImageWithCaptionSlicePrimary,
			MembershipPageDocumentDataBodySlice,
			NavigationDocument,
			NavigationDocumentData,
			NavigationDocumentDataNavtoItem,
			PageDocument,
			PageDocumentData,
			PageDocumentDataSlicesSlice,
			PostDocument,
			PostDocumentData,
			PostDocumentDataCategoriesItem,
			PostDocumentDataBodySlice,
			SponsorsDocument,
			SponsorsDocumentData,
			SponsorsDocumentDataSponsorItem,
			SponsorshipPageDocument,
			SponsorshipPageDocumentData,
			SponsorshipPageDocumentDataBodyCtaCardsSlicePrimary,
			SponsorshipPageDocumentDataBodyCtaCardsSliceItem,
			SponsorshipPageDocumentDataBodyInfoPanelSlicePrimary,
			SponsorshipPageDocumentDataBodyInfoPanelSliceItem,
			SponsorshipPageDocumentDataBodyTextSlicePrimary,
			SponsorshipPageDocumentDataBodyImageWithCaptionSlicePrimary,
			SponsorshipPageDocumentDataBodySponsorsCardListSlicePrimary,
			SponsorshipPageDocumentDataBodySlice,
			TennerPageDocument,
			TennerPageDocumentData,
			TennerPageDocumentDataBodyTextSlicePrimary,
			TennerPageDocumentDataBodyImageWithCaptionSlicePrimary,
			TennerPageDocumentDataBodySlice,
			TennerSeriesDocument,
			TennerSeriesDocumentData,
			TennerSeriesDocumentDataBodyTextSlicePrimary,
			TennerSeriesDocumentDataBodyImageWithCaptionSlicePrimary,
			TennerSeriesDocumentDataBodySlice,
			TennerSeriesPageDocument,
			TennerSeriesPageDocumentData,
			TennerSeriesPageDocumentDataBodyTextSlicePrimary,
			TennerSeriesPageDocumentDataBodyMediaSlicePrimary,
			TennerSeriesPageDocumentDataBodyImageWithCaptionSlicePrimary,
			TennerSeriesPageDocumentDataBodySlice,
			TerritorialAcknowledgementDocument,
			TerritorialAcknowledgementDocumentData,
			TrailsPageDocument,
			TrailsPageDocumentData,
			TrailsPageDocumentDataBodyTextSlicePrimary,
			TrailsPageDocumentDataBodyTextWithEmbedSlicePrimary,
			TrailsPageDocumentDataBodySlice,
			AllDocumentTypes,
			CallToActionSlice,
			CallToActionSliceDefaultPrimary,
			CallToActionSliceVariation,
			CallToActionSliceDefault,
			CtaCardsSlice,
			CtaCardsSliceDefaultPrimary,
			CtaCardsSliceDefaultItem,
			CtaCardsSliceVariation,
			CtaCardsSliceDefault,
			ImageWithCaptionSlice,
			ImageWithCaptionSliceDefaultPrimary,
			ImageWithCaptionSliceVariation,
			ImageWithCaptionSliceDefault,
			InfoPanelSlice,
			InfoPanelSliceDefaultPrimary,
			InfoPanelSliceDefaultItem,
			InfoPanelSliceVariation,
			InfoPanelSliceDefault,
			MediaSlice,
			MediaSliceDefaultPrimary,
			MediaSliceVariation,
			MediaSliceDefault,
			PostListSlice,
			PostListSliceDefaultPrimary,
			PostListSliceVariation,
			PostListSliceDefault,
			PullQuoteSlice,
			PullQuoteSliceDefaultPrimary,
			PullQuoteSliceVariation,
			PullQuoteSliceDefault,
			TeamSlice,
			TeamSliceDefaultPrimary,
			TeamSliceDefaultItem,
			TeamSliceVariation,
			TeamSliceDefault,
			TextSlice,
			TextSliceDefaultPrimary,
			TextSliceVariation,
			TextSliceDefault,
			TextWithEmbedSlice,
			TextWithEmbedSliceDefaultPrimary,
			TextWithEmbedSliceVariation,
			TextWithEmbedSliceDefault
		}
	}
}
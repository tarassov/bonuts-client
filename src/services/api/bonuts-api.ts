import { emptySplitApi as api } from "@/services/api/empty-api";

const injectedRtkApi = api.injectEndpoints({
	endpoints: (build) => ({
		getAccountOperationsHistory: build.query<GetAccountOperationsHistoryApiResponse, GetAccountOperationsHistoryApiArg>({
			query: (queryArg) => ({
				url: `/account_operations/history`,
				params: {
					tenant: queryArg.tenant,
					profile_id: queryArg.profileId,
					account_type: queryArg.accountType,
					operation_type: queryArg.operationType,
					search: queryArg.search,
					date_from: queryArg.dateFrom,
					date_to: queryArg.dateTo,
					page: queryArg.page,
					per_page: queryArg.perPage,
				},
			}),
		}),
		getAccountOperationsSummary: build.query<GetAccountOperationsSummaryApiResponse, GetAccountOperationsSummaryApiArg>({
			query: (queryArg) => ({
				url: `/account_operations/summary`,
				params: {
					tenant: queryArg.tenant,
					profile_id: queryArg.profileId,
					account_type: queryArg.accountType,
					date_from: queryArg.dateFrom,
					date_to: queryArg.dateTo,
				},
			}),
		}),
		postAccountOperations: build.mutation<PostAccountOperationsApiResponse, PostAccountOperationsApiArg>({
			query: (queryArg) => ({ url: `/account_operations`, method: "POST", body: queryArg.body }),
		}),
		getAccountOperations: build.query<GetAccountOperationsApiResponse, GetAccountOperationsApiArg>({
			query: (queryArg) => ({
				url: `/account_operations`,
				params: {
					tenant: queryArg.tenant,
					account_id: queryArg.accountId,
					page: queryArg.page,
				},
			}),
		}),
		postAccountOperationsTransfer: build.mutation<PostAccountOperationsTransferApiResponse, PostAccountOperationsTransferApiArg>({
			query: (queryArg) => ({ url: `/account_operations/transfer`, method: "POST", body: queryArg.body }),
		}),
		postAccountOperationsShareAll: build.mutation<PostAccountOperationsShareAllApiResponse, PostAccountOperationsShareAllApiArg>({
			query: (queryArg) => ({ url: `/account_operations/share_all`, method: "POST", body: queryArg.body }),
		}),
		getAccountsById: build.query<GetAccountsByIdApiResponse, GetAccountsByIdApiArg>({
			query: (queryArg) => ({
				url: `/accounts/${queryArg.id}`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postAdminDeposit: build.mutation<PostAdminDepositApiResponse, PostAdminDepositApiArg>({
			query: (queryArg) => ({ url: `/admin_deposit`, method: "POST", body: queryArg.body }),
		}),
		postAiThankYouMessages: build.mutation<PostAiThankYouMessagesApiResponse, PostAiThankYouMessagesApiArg>({
			query: (queryArg) => ({
				url: `/ai/thank_you_messages`,
				method: "POST",
				body: queryArg.aiThankYouRequest,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postBecome: build.mutation<PostBecomeApiResponse, PostBecomeApiArg>({
			query: (queryArg) => ({
				url: `/become`,
				method: "POST",
				body: queryArg.body,
				headers: {
					"X-Auth-Mode": queryArg["X-Auth-Mode"],
					"X-CSRF-Token": queryArg["X-CSRF-Token"],
				},
			}),
		}),
		getSession: build.query<GetSessionApiResponse, GetSessionApiArg>({
			query: (queryArg) => ({
				url: `/session`,
				headers: {
					Origin: queryArg.origin,
				},
			}),
		}),
		deleteSession: build.mutation<DeleteSessionApiResponse, DeleteSessionApiArg>({
			query: (queryArg) => ({
				url: `/session`,
				method: "DELETE",
				headers: {
					"X-CSRF-Token": queryArg["X-CSRF-Token"],
				},
			}),
		}),
		postSessionMigrate: build.mutation<PostSessionMigrateApiResponse, PostSessionMigrateApiArg>({
			query: (queryArg) => ({
				url: `/session/migrate`,
				method: "POST",
				headers: {
					Origin: queryArg.origin,
				},
			}),
		}),
		getCircles: build.query<GetCirclesApiResponse, GetCirclesApiArg>({
			query: (queryArg) => ({
				url: `/circles`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postCircles: build.mutation<PostCirclesApiResponse, PostCirclesApiArg>({
			query: (queryArg) => ({ url: `/circles`, method: "POST", body: queryArg.body }),
		}),
		getCirclesById: build.query<GetCirclesByIdApiResponse, GetCirclesByIdApiArg>({
			query: (queryArg) => ({
				url: `/circles/${queryArg.id}`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		patchCirclesById: build.mutation<PatchCirclesByIdApiResponse, PatchCirclesByIdApiArg>({
			query: (queryArg) => ({ url: `/circles/${queryArg.id}`, method: "PATCH", body: queryArg.body }),
		}),
		deleteCirclesById: build.mutation<DeleteCirclesByIdApiResponse, DeleteCirclesByIdApiArg>({
			query: (queryArg) => ({
				url: `/circles/${queryArg.id}`,
				method: "DELETE",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postClientRequests: build.mutation<PostClientRequestsApiResponse, PostClientRequestsApiArg>({
			query: (queryArg) => ({ url: `/client_requests`, method: "POST", body: queryArg.body }),
		}),
		getDonuts: build.query<GetDonutsApiResponse, GetDonutsApiArg>({
			query: (queryArg) => ({
				url: `/donuts`,
				params: {
					tenant: queryArg.tenant,
					all: queryArg.all,
					search_text: queryArg.searchText,
					sort: queryArg.sort,
					page: queryArg.page,
					per_page: queryArg.perPage,
				},
			}),
		}),
		postDonuts: build.mutation<PostDonutsApiResponse, PostDonutsApiArg>({
			query: (queryArg) => ({ url: `/donuts`, method: "POST", body: queryArg.body }),
		}),
		getDonutsById: build.query<GetDonutsByIdApiResponse, GetDonutsByIdApiArg>({
			query: (queryArg) => ({
				url: `/donuts/${queryArg.id}`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		putDonutsById: build.mutation<PutDonutsByIdApiResponse, PutDonutsByIdApiArg>({
			query: (queryArg) => ({ url: `/donuts/${queryArg.id}`, method: "PUT", body: queryArg.body }),
		}),
		getEvents: build.query<GetEventsApiResponse, GetEventsApiArg>({
			query: (queryArg) => ({
				url: `/events`,
				params: {
					tenant: queryArg.tenant,
					showMine: queryArg.showMine,
					showOnlyNotifications: queryArg.showOnlyNotifications,
					exceptNotifications: queryArg.exceptNotifications,
					searchText: queryArg.searchText,
					page: queryArg.page,
				},
			}),
		}),
		getEventsPinned: build.query<GetEventsPinnedApiResponse, GetEventsPinnedApiArg>({
			query: (queryArg) => ({
				url: `/events/pinned`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getEventsById: build.query<GetEventsByIdApiResponse, GetEventsByIdApiArg>({
			query: (queryArg) => ({
				url: `/events/${queryArg.id}`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		putEventsById: build.mutation<PutEventsByIdApiResponse, PutEventsByIdApiArg>({
			query: (queryArg) => ({ url: `/events/${queryArg.id}`, method: "PUT", body: queryArg.body }),
		}),
		postEventsByIdLike: build.mutation<PostEventsByIdLikeApiResponse, PostEventsByIdLikeApiArg>({
			query: (queryArg) => ({ url: `/events/${queryArg.id}/like`, method: "POST", body: queryArg.body }),
		}),
		postEventsByIdComments: build.mutation<PostEventsByIdCommentsApiResponse, PostEventsByIdCommentsApiArg>({
			query: (queryArg) => ({ url: `/events/${queryArg.id}/comments`, method: "POST", body: queryArg.body }),
		}),
		postHrChatsByHrChatIdMessages: build.mutation<PostHrChatsByHrChatIdMessagesApiResponse, PostHrChatsByHrChatIdMessagesApiArg>({
			query: (queryArg) => ({
				url: `/hr_chats/${queryArg.hrChatId}/messages`,
				method: "POST",
				body: queryArg.body,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postHrChats: build.mutation<PostHrChatsApiResponse, PostHrChatsApiArg>({
			query: (queryArg) => ({
				url: `/hr_chats`,
				method: "POST",
				body: queryArg.body,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getHrChats: build.query<GetHrChatsApiResponse, GetHrChatsApiArg>({
			query: (queryArg) => ({
				url: `/hr_chats`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getHrChatsById: build.query<GetHrChatsByIdApiResponse, GetHrChatsByIdApiArg>({
			query: (queryArg) => ({
				url: `/hr_chats/${queryArg.id}`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		deleteHrChatsById: build.mutation<DeleteHrChatsByIdApiResponse, DeleteHrChatsByIdApiArg>({
			query: (queryArg) => ({
				url: `/hr_chats/${queryArg.id}`,
				method: "DELETE",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getInvitationsActivation: build.query<GetInvitationsActivationApiResponse, GetInvitationsActivationApiArg>({
			query: (queryArg) => ({
				url: `/invitations/activation`,
				params: {
					token: queryArg.token,
				},
			}),
		}),
		postInvitationsActivation: build.mutation<PostInvitationsActivationApiResponse, PostInvitationsActivationApiArg>({
			query: (queryArg) => ({
				url: `/invitations/activation`,
				method: "POST",
				body: queryArg.invitationActivationRequest,
				headers: {
					Origin: queryArg.origin,
				},
			}),
		}),
		postInvitationsByIdClose: build.mutation<PostInvitationsByIdCloseApiResponse, PostInvitationsByIdCloseApiArg>({
			query: (queryArg) => ({
				url: `/invitations/${queryArg.id}/close`,
				method: "POST",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getInvitations: build.query<GetInvitationsApiResponse, GetInvitationsApiArg>({
			query: (queryArg) => ({
				url: `/invitations`,
				params: {
					tenant: queryArg.tenant,
					search_text: queryArg.searchText,
					page: queryArg.page,
					per_page: queryArg.perPage,
					declined: queryArg.declined,
					accepted: queryArg.accepted,
					closed: queryArg.closed,
				},
			}),
		}),
		postInvitations: build.mutation<PostInvitationsApiResponse, PostInvitationsApiArg>({
			query: (queryArg) => ({ url: `/invitations`, method: "POST", body: queryArg.body }),
		}),
		postInvitationsByIdAccept: build.mutation<PostInvitationsByIdAcceptApiResponse, PostInvitationsByIdAcceptApiArg>({
			query: (queryArg) => ({ url: `/invitations/${queryArg.id}/accept`, method: "POST" }),
		}),
		postInvitationsByIdDecline: build.mutation<PostInvitationsByIdDeclineApiResponse, PostInvitationsByIdDeclineApiArg>({
			query: (queryArg) => ({ url: `/invitations/${queryArg.id}/decline`, method: "POST" }),
		}),
		getInvitationsByIdLink: build.query<GetInvitationsByIdLinkApiResponse, GetInvitationsByIdLinkApiArg>({
			query: (queryArg) => ({
				url: `/invitations/${queryArg.id}/link`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getInvitationsResolve: build.query<GetInvitationsResolveApiResponse, GetInvitationsResolveApiArg>({
			query: (queryArg) => ({
				url: `/invitations/resolve`,
				params: {
					token: queryArg.token,
				},
			}),
		}),
		getInvitationsMy: build.query<GetInvitationsMyApiResponse, GetInvitationsMyApiArg>({
			query: () => ({ url: `/invitations/my` }),
		}),
		getParticipationCurrentWeek: build.query<GetParticipationCurrentWeekApiResponse, GetParticipationCurrentWeekApiArg>({
			query: (queryArg) => ({
				url: `/participation/current_week`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getParticipationWeeklyRecognitionCurrent: build.query<GetParticipationWeeklyRecognitionCurrentApiResponse, GetParticipationWeeklyRecognitionCurrentApiArg>({
			query: (queryArg) => ({
				url: `/participation/weekly_recognition_current`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postParticipationFeedRead: build.mutation<PostParticipationFeedReadApiResponse, PostParticipationFeedReadApiArg>({
			query: (queryArg) => ({
				url: `/participation/feed_read`,
				method: "POST",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getPlugins: build.query<GetPluginsApiResponse, GetPluginsApiArg>({
			query: (queryArg) => ({
				url: `/plugins`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postPluginsByIdActivate: build.mutation<PostPluginsByIdActivateApiResponse, PostPluginsByIdActivateApiArg>({
			query: (queryArg) => ({
				url: `/plugins/${queryArg.id}/activate`,
				method: "POST",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postPluginsByIdDeactivate: build.mutation<PostPluginsByIdDeactivateApiResponse, PostPluginsByIdDeactivateApiArg>({
			query: (queryArg) => ({
				url: `/plugins/${queryArg.id}/deactivate`,
				method: "POST",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		patchPluginsById: build.mutation<PatchPluginsByIdApiResponse, PatchPluginsByIdApiArg>({
			query: (queryArg) => ({ url: `/plugins/${queryArg.id}`, method: "PATCH", body: queryArg.body }),
		}),
		getProfileNotifications: build.query<GetProfileNotificationsApiResponse, GetProfileNotificationsApiArg>({
			query: (queryArg) => ({
				url: `/profile_notifications`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postProfileNotificationsByIdActivate: build.mutation<PostProfileNotificationsByIdActivateApiResponse, PostProfileNotificationsByIdActivateApiArg>({
			query: (queryArg) => ({ url: `/profile_notifications/${queryArg.id}/activate`, method: "POST", body: queryArg.body }),
		}),
		postProfileNotificationsByIdDeactivate: build.mutation<PostProfileNotificationsByIdDeactivateApiResponse, PostProfileNotificationsByIdDeactivateApiArg>({
			query: (queryArg) => ({ url: `/profile_notifications/${queryArg.id}/deactivate`, method: "POST", body: queryArg.body }),
		}),
		getProfilesByProfileIdProfilePictures: build.query<GetProfilesByProfileIdProfilePicturesApiResponse, GetProfilesByProfileIdProfilePicturesApiArg>({
			query: (queryArg) => ({
				url: `/profiles/${queryArg.profileId}/profile_pictures`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postProfilesByProfileIdProfilePictures: build.mutation<PostProfilesByProfileIdProfilePicturesApiResponse, PostProfilesByProfileIdProfilePicturesApiArg>({
			query: (queryArg) => ({ url: `/profiles/${queryArg.profileId}/profile_pictures`, method: "POST", body: queryArg.body }),
		}),
		getProfilePicturesById: build.query<GetProfilePicturesByIdApiResponse, GetProfilePicturesByIdApiArg>({
			query: (queryArg) => ({
				url: `/profile_pictures/${queryArg.id}`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		deleteProfilePicturesById: build.mutation<DeleteProfilePicturesByIdApiResponse, DeleteProfilePicturesByIdApiArg>({
			query: (queryArg) => ({
				url: `/profile_pictures/${queryArg.id}`,
				method: "DELETE",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postProfilePicturesByIdLike: build.mutation<PostProfilePicturesByIdLikeApiResponse, PostProfilePicturesByIdLikeApiArg>({
			query: (queryArg) => ({
				url: `/profile_pictures/${queryArg.id}/like`,
				method: "POST",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getProfilePicturesByIdImageAndVersion: build.query<GetProfilePicturesByIdImageAndVersionApiResponse, GetProfilePicturesByIdImageAndVersionApiArg>({
			query: (queryArg) => ({
				url: `/profile_pictures/${queryArg.id}/image/${queryArg.version}`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postProfilePicturesByProfilePictureIdComments: build.mutation<PostProfilePicturesByProfilePictureIdCommentsApiResponse, PostProfilePicturesByProfilePictureIdCommentsApiArg>({
			query: (queryArg) => ({
				url: `/profile_pictures/${queryArg.profilePictureId}/comments`,
				method: "POST",
				params: {
					tenant: queryArg.tenant,
					text: queryArg.text,
					parent_id: queryArg.parentId,
				},
			}),
		}),
		getProfile: build.query<GetProfileApiResponse, GetProfileApiArg>({
			query: (queryArg) => ({
				url: `/profile`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getProfilesById: build.query<GetProfilesByIdApiResponse, GetProfilesByIdApiArg>({
			query: (queryArg) => ({
				url: `/profiles/${queryArg.id}`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		putProfilesById: build.mutation<PutProfilesByIdApiResponse, PutProfilesByIdApiArg>({
			query: (queryArg) => ({ url: `/profiles/${queryArg.id}`, method: "PUT", body: queryArg.body }),
		}),
		postProfilesByIdSetActivity: build.mutation<PostProfilesByIdSetActivityApiResponse, PostProfilesByIdSetActivityApiArg>({
			query: (queryArg) => ({ url: `/profiles/${queryArg.id}/set_activity`, method: "POST", body: queryArg.body }),
		}),
		getProfiles: build.query<GetProfilesApiResponse, GetProfilesApiArg>({
			query: (queryArg) => ({
				url: `/profiles`,
				params: {
					tenant: queryArg.tenant,
					show_balance: queryArg.showBalance,
					show_score: queryArg.showScore,
					show_sent: queryArg.showSent,
					search_text: queryArg.searchText,
					sort: queryArg.sort,
					page: queryArg.page,
					per_page: queryArg.perPage,
				},
			}),
		}),
		getReportsProfiles: build.query<GetReportsProfilesApiResponse, GetReportsProfilesApiArg>({
			query: (queryArg) => ({
				url: `/reports/profiles`,
				params: {
					tenant: queryArg.tenant,
					report_type: queryArg.reportType,
					date_from: queryArg.dateFrom,
					date_to: queryArg.dateTo,
					search_text: queryArg.searchText,
				},
			}),
		}),
		getRequests: build.query<GetRequestsApiResponse, GetRequestsApiArg>({
			query: (queryArg) => ({
				url: `/requests`,
				params: {
					active: queryArg.active,
					archive: queryArg.archive,
					incoming: queryArg.incoming,
					my: queryArg.my,
					tenant: queryArg.tenant,
					page: queryArg.page,
					per_page: queryArg.perPage,
					search: queryArg.search,
				},
			}),
		}),
		postRequests: build.mutation<PostRequestsApiResponse, PostRequestsApiArg>({
			query: (queryArg) => ({ url: `/requests`, method: "POST", body: queryArg.body }),
		}),
		postRequestsActivate: build.mutation<PostRequestsActivateApiResponse, PostRequestsActivateApiArg>({
			query: (queryArg) => ({ url: `/requests/activate`, method: "POST", body: queryArg.body }),
		}),
		postRequestsRefund: build.mutation<PostRequestsRefundApiResponse, PostRequestsRefundApiArg>({
			query: (queryArg) => ({ url: `/requests/refund`, method: "POST", body: queryArg.body }),
		}),
		postRequestsRollback: build.mutation<PostRequestsRollbackApiResponse, PostRequestsRollbackApiArg>({
			query: (queryArg) => ({ url: `/requests/rollback`, method: "POST", body: queryArg.body }),
		}),
		postRequestsClose: build.mutation<PostRequestsCloseApiResponse, PostRequestsCloseApiArg>({
			query: (queryArg) => ({ url: `/requests/close`, method: "POST", body: queryArg.body }),
		}),
		getRequestsLegacy: build.query<GetRequestsLegacyApiResponse, GetRequestsLegacyApiArg>({
			query: (queryArg) => ({
				url: `/requests/legacy`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getRequestsMetrics: build.query<GetRequestsMetricsApiResponse, GetRequestsMetricsApiArg>({
			query: (queryArg) => ({
				url: `/requests/metrics`,
				params: {
					tenant: queryArg.tenant,
					my: queryArg.my,
					search: queryArg.search,
				},
			}),
		}),
		getRequestsExport: build.query<GetRequestsExportApiResponse, GetRequestsExportApiArg>({
			query: (queryArg) => ({
				url: `/requests/export`,
				params: {
					tenant: queryArg.tenant,
					active: queryArg.active,
					archive: queryArg.archive,
					incoming: queryArg.incoming,
					my: queryArg.my,
					search: queryArg.search,
				},
			}),
		}),
		getDonutsSchedulers: build.query<GetDonutsSchedulersApiResponse, GetDonutsSchedulersApiArg>({
			query: (queryArg) => ({
				url: `/donuts_schedulers`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postDonutsSchedulers: build.mutation<PostDonutsSchedulersApiResponse, PostDonutsSchedulersApiArg>({
			query: (queryArg) => ({ url: `/donuts_schedulers`, method: "POST", body: queryArg.body }),
		}),
		getDonutsSchedulersById: build.query<GetDonutsSchedulersByIdApiResponse, GetDonutsSchedulersByIdApiArg>({
			query: (queryArg) => ({
				url: `/donuts_schedulers/${queryArg.id}`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		patchDonutsSchedulersById: build.mutation<PatchDonutsSchedulersByIdApiResponse, PatchDonutsSchedulersByIdApiArg>({
			query: (queryArg) => ({ url: `/donuts_schedulers/${queryArg.id}`, method: "PATCH", body: queryArg.body }),
		}),
		deleteDonutsSchedulersById: build.mutation<DeleteDonutsSchedulersByIdApiResponse, DeleteDonutsSchedulersByIdApiArg>({
			query: (queryArg) => ({
				url: `/donuts_schedulers/${queryArg.id}`,
				method: "DELETE",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getStatus: build.query<GetStatusApiResponse, GetStatusApiArg>({
			query: () => ({ url: `/status` }),
		}),
		getSystemNotifications: build.query<GetSystemNotificationsApiResponse, GetSystemNotificationsApiArg>({
			query: (queryArg) => ({
				url: `/system_notifications`,
				params: {
					tenant: queryArg.tenant,
					before_id: queryArg.beforeId,
				},
			}),
		}),
		getSystemNotificationsUnread: build.query<GetSystemNotificationsUnreadApiResponse, GetSystemNotificationsUnreadApiArg>({
			query: (queryArg) => ({
				url: `/system_notifications/unread`,
				params: {
					tenant: queryArg.tenant,
					before_id: queryArg.beforeId,
				},
			}),
		}),
		patchSystemNotificationsReadAll: build.mutation<PatchSystemNotificationsReadAllApiResponse, PatchSystemNotificationsReadAllApiArg>({
			query: (queryArg) => ({
				url: `/system_notifications/read_all`,
				method: "PATCH",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		patchSystemNotificationsByIdRead: build.mutation<PatchSystemNotificationsByIdReadApiResponse, PatchSystemNotificationsByIdReadApiArg>({
			query: (queryArg) => ({
				url: `/system_notifications/${queryArg.id}/read`,
				method: "PATCH",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		getTelegramChat: build.query<GetTelegramChatApiResponse, GetTelegramChatApiArg>({
			query: () => ({ url: `/telegram_chat` }),
		}),
		postTenantPlugins: build.mutation<PostTenantPluginsApiResponse, PostTenantPluginsApiArg>({
			query: (queryArg) => ({ url: `/tenant_plugins`, method: "POST", body: queryArg.body }),
		}),
		patchTenantPluginsById: build.mutation<PatchTenantPluginsByIdApiResponse, PatchTenantPluginsByIdApiArg>({
			query: (queryArg) => ({ url: `/tenant_plugins/${queryArg.id}`, method: "PATCH", body: queryArg.body }),
		}),
		postTenantsByTenantNameJoin: build.mutation<PostTenantsByTenantNameJoinApiResponse, PostTenantsByTenantNameJoinApiArg>({
			query: (queryArg) => ({ url: `/tenants/${queryArg.tenantName}/join`, method: "POST" }),
		}),
		getTenantCurrent: build.query<GetTenantCurrentApiResponse, GetTenantCurrentApiArg>({
			query: (queryArg) => ({
				url: `/tenant/current`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		putTenantCurrent: build.mutation<PutTenantCurrentApiResponse, PutTenantCurrentApiArg>({
			query: (queryArg) => ({ url: `/tenant/current`, method: "PUT", body: queryArg.body }),
		}),
		getTenantsAccessible: build.query<GetTenantsAccessibleApiResponse, GetTenantsAccessibleApiArg>({
			query: () => ({ url: `/tenants/accessible` }),
		}),
		getTenants: build.query<GetTenantsApiResponse, GetTenantsApiArg>({
			query: () => ({ url: `/tenants` }),
		}),
		getTies: build.query<GetTiesApiResponse, GetTiesApiArg>({
			query: (queryArg) => ({
				url: `/ties`,
				params: {
					tenant: queryArg.tenant,
					date_from: queryArg.dateFrom,
					date_to: queryArg.dateTo,
				},
			}),
		}),
		postUserActivityHeartbeat: build.mutation<PostUserActivityHeartbeatApiResponse, PostUserActivityHeartbeatApiArg>({
			query: (queryArg) => ({
				url: `/user_activity/heartbeat`,
				method: "POST",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postAvatars: build.mutation<PostAvatarsApiResponse, PostAvatarsApiArg>({
			query: (queryArg) => ({ url: `/avatars`, method: "POST", body: queryArg.body }),
		}),
		postUsersSetNewEmail: build.mutation<PostUsersSetNewEmailApiResponse, PostUsersSetNewEmailApiArg>({
			query: (queryArg) => ({ url: `/users/set_new_email`, method: "POST", body: queryArg.body }),
		}),
		postRegister: build.mutation<PostRegisterApiResponse, PostRegisterApiArg>({
			query: (queryArg) => ({ url: `/register`, method: "POST", body: queryArg.body }),
		}),
		postConfirmEmail: build.mutation<PostConfirmEmailApiResponse, PostConfirmEmailApiArg>({
			query: (queryArg) => ({
				url: `/confirm_email`,
				method: "POST",
				body: queryArg.body,
				headers: {
					"X-Auth-Mode": queryArg["X-Auth-Mode"],
					"X-CSRF-Token": queryArg["X-CSRF-Token"],
				},
			}),
		}),
		getConfirmEmail: build.query<GetConfirmEmailApiResponse, GetConfirmEmailApiArg>({
			query: (queryArg) => ({
				url: `/confirm_email`,
				params: {
					token: queryArg.token,
				},
			}),
		}),
		postDemoAuthenticate: build.mutation<PostDemoAuthenticateApiResponse, PostDemoAuthenticateApiArg>({
			query: (queryArg) => ({
				url: `/demo_authenticate`,
				method: "POST",
				headers: {
					"X-Auth-Mode": queryArg["X-Auth-Mode"],
					"X-CSRF-Token": queryArg["X-CSRF-Token"],
				},
			}),
		}),
		postAuthenticate: build.mutation<PostAuthenticateApiResponse, PostAuthenticateApiArg>({
			query: (queryArg) => ({
				url: `/authenticate`,
				method: "POST",
				body: queryArg.body,
				headers: {
					"X-Auth-Mode": queryArg["X-Auth-Mode"],
					"X-CSRF-Token": queryArg["X-CSRF-Token"],
				},
			}),
		}),
		postLogout: build.mutation<PostLogoutApiResponse, PostLogoutApiArg>({
			query: (queryArg) => ({
				url: `/logout`,
				method: "POST",
				headers: {
					Origin: queryArg.origin,
				},
			}),
		}),
		postSendConfirmEmail: build.mutation<PostSendConfirmEmailApiResponse, PostSendConfirmEmailApiArg>({
			query: (queryArg) => ({ url: `/send_confirm_email`, method: "POST", body: queryArg.body }),
		}),
		postRefreshToken: build.mutation<PostRefreshTokenApiResponse, PostRefreshTokenApiArg>({
			query: () => ({ url: `/refresh_token`, method: "POST" }),
		}),
		getUsersRecover: build.query<GetUsersRecoverApiResponse, GetUsersRecoverApiArg>({
			query: (queryArg) => ({
				url: `/users/recover`,
				params: {
					recover_token: queryArg.recoverToken,
				},
			}),
		}),
		putUsersPassword: build.mutation<PutUsersPasswordApiResponse, PutUsersPasswordApiArg>({
			query: (queryArg) => ({ url: `/users/password`, method: "PUT", body: queryArg.body }),
		}),
		postUsersPassword: build.mutation<PostUsersPasswordApiResponse, PostUsersPasswordApiArg>({
			query: (queryArg) => ({
				url: `/users/password`,
				method: "POST",
				body: queryArg.body,
				headers: {
					"X-Auth-Mode": queryArg["X-Auth-Mode"],
					"X-CSRF-Token": queryArg["X-CSRF-Token"],
				},
			}),
		}),
		putUserLocale: build.mutation<PutUserLocaleApiResponse, PutUserLocaleApiArg>({
			query: (queryArg) => ({ url: `/user/locale`, method: "PUT", body: queryArg.body }),
		}),
		postUsersGenerateTg: build.mutation<PostUsersGenerateTgApiResponse, PostUsersGenerateTgApiArg>({
			query: (queryArg) => ({
				url: `/users/generate_tg`,
				method: "POST",
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
		postVkConnect: build.mutation<PostVkConnectApiResponse, PostVkConnectApiArg>({
			query: (queryArg) => ({ url: `/vk/connect`, method: "POST", body: queryArg.body }),
		}),
		deleteVkDisconnect: build.mutation<DeleteVkDisconnectApiResponse, DeleteVkDisconnectApiArg>({
			query: (queryArg) => ({
				url: `/vk/disconnect`,
				method: "DELETE",
				params: {
					tenant: queryArg.tenant,
					user_id: queryArg.userId,
				},
			}),
		}),
		postVkLogin: build.mutation<PostVkLoginApiResponse, PostVkLoginApiArg>({
			query: (queryArg) => ({
				url: `/vk/login`,
				method: "POST",
				body: queryArg.body,
				headers: {
					"X-Auth-Mode": queryArg["X-Auth-Mode"],
					"X-CSRF-Token": queryArg["X-CSRF-Token"],
				},
			}),
		}),
		getVkMe: build.query<GetVkMeApiResponse, GetVkMeApiArg>({
			query: () => ({ url: `/vk/me` }),
		}),
		getWeeklyRecognitionBadges: build.query<GetWeeklyRecognitionBadgesApiResponse, GetWeeklyRecognitionBadgesApiArg>({
			query: (queryArg) => ({
				url: `/weekly_recognition_badges`,
				params: {
					tenant: queryArg.tenant,
					search: queryArg.search,
					badge_type: queryArg.badgeType,
					date_from: queryArg.dateFrom,
					date_to: queryArg.dateTo,
					page: queryArg.page,
					per_page: queryArg.perPage,
				},
			}),
		}),
		getWeeklyRecognitionBadgesLatest: build.query<GetWeeklyRecognitionBadgesLatestApiResponse, GetWeeklyRecognitionBadgesLatestApiArg>({
			query: (queryArg) => ({
				url: `/weekly_recognition_badges/latest`,
				params: {
					tenant: queryArg.tenant,
				},
			}),
		}),
	}),
	overrideExisting: false,
});
export { injectedRtkApi as bonutsApi };
export type GetAccountOperationsHistoryApiResponse = /** status 200 success */ {
	data: {
		id: number;
		account_type: "self" | "distrib";
		operation_type: "purchase" | "refund" | "transfer" | "other";
		deal_type?: string | null;
		direction: -1 | 1;
		amount: number;
		comment?: string | null;
		created_at: string;
		from_profile?: {
			id: number;
			name?: string | null;
		} | null;
		to_profile?: {
			id: number;
			name?: string | null;
		} | null;
		/** present for purchase and refund operations only */
		purchase?: {
			request_id: number;
			status: 0 | 1 | 2;
			status_name: "incoming" | "active" | "closed";
			product_id: number;
			product_name?: string | null;
		} | null;
	}[];
};
export type GetAccountOperationsHistoryApiArg = {
	tenant: string;
	profileId: number;
	accountType?: "all" | "self" | "distrib";
	operationType?: "all" | "purchase" | "refund" | "transfer";
	search?: string;
	dateFrom?: string;
	dateTo?: string;
	page?: number;
	perPage?: number;
};
export type GetAccountOperationsSummaryApiResponse = /** status 200 success */ {
	data: {
		profile_id: number;
		period: {
			date_from: string | null;
			date_to: string | null;
		};
		/** total amount spent on purchases */
		spent: number;
		purchases_count: number;
		/** total amount returned by refunds */
		refunded: number;
		refunds_count: number;
		/** total amount received via transfers */
		received_from_colleagues: number;
		received_from_colleagues_count: number;
	};
};
export type GetAccountOperationsSummaryApiArg = {
	tenant: string;
	profileId: number;
	accountType?: "all" | "self" | "distrib";
	dateFrom?: string;
	dateTo?: string;
};
export type PostAccountOperationsApiResponse = /** status 201 success */ {
	error?: boolean;
	message?: string;
	errorText?: string;
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			amount: any;
			parent_operation_id?: (number | null) | null;
			direction: number;
			comment?: (string | null) | null;
			deal_id?: number;
			created_at: string;
			created_at_utc: string;
			updated_at?: string;
		};
	}[];
};
export type PostAccountOperationsApiArg = {
	body: {
		tenant: string;
		amount: number;
		from_profile_id?: number;
		to_profile_ids: number[];
		comment: string;
		share_for_all?: boolean;
		is_for_distrib?: boolean;
		burn_old?: boolean;
		to_self_account?: boolean;
	};
};
export type GetAccountOperationsApiResponse = /** status 200 success */ {
	error?: boolean;
	message?: string;
	errorText?: string;
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			amount: any;
			parent_operation_id?: (number | null) | null;
			direction: number;
			comment?: (string | null) | null;
			deal_id?: number;
			created_at: string;
			created_at_utc: string;
			updated_at?: string;
		};
	}[];
};
export type GetAccountOperationsApiArg = {
	tenant?: string;
	accountId?: string;
	page?: number;
};
export type PostAccountOperationsTransferApiResponse = /** status 201 success */ {
	error?: boolean;
	message?: string;
	errorText?: string;
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			amount: any;
			parent_operation_id?: (number | null) | null;
			direction: number;
			comment?: (string | null) | null;
			deal_id?: number;
			created_at: string;
			created_at_utc: string;
			updated_at?: string;
		};
	}[];
};
export type PostAccountOperationsTransferApiArg = {
	body: {
		tenant: string;
		amount: number;
		to_profile_ids: number[];
		comment: string;
	};
};
export type PostAccountOperationsShareAllApiResponse = /** status 200 success */ {
	error?: boolean;
	message?: string;
	errorText?: string;
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			amount: any;
			parent_operation_id?: (number | null) | null;
			direction: number;
			comment?: (string | null) | null;
			deal_id?: number;
			created_at: string;
			created_at_utc: string;
			updated_at?: string;
		};
	}[];
};
export type PostAccountOperationsShareAllApiArg = {
	body: {
		tenant: string;
		amount: number;
		comment: string;
		burn_old?: boolean;
		to_self_account?: boolean;
	};
};
export type GetAccountsByIdApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			balance: number;
			type?: string;
			last_operation?: {
				amount?: number;
				date?: string;
				date_utc?: string;
				direction?: "+" | "-";
			};
		};
	};
};
export type GetAccountsByIdApiArg = {
	id: number;
	tenant: string;
};
export type PostAdminDepositApiResponse = /** status 200 success */ {
	error?: boolean;
	message?: string;
	errorText?: string;
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			amount: any;
			parent_operation_id?: (number | null) | null;
			direction: number;
			comment?: (string | null) | null;
			deal_id?: number;
			created_at: string;
			created_at_utc: string;
			updated_at?: string;
		};
	}[];
};
export type PostAdminDepositApiArg = {
	body: {
		tenant: string;
		amount: number;
		/** Recipient's account type distrib or self */
		account_type?: "self" | "distrib";
		to_profile_ids: number[];
		comment: string;
	};
};
export type PostAiThankYouMessagesApiResponse = /** status 200 Thank-you draft */ AiThankYouResponse;
export type PostAiThankYouMessagesApiArg = {
	tenant: string;
	aiThankYouRequest: AiThankYouRequest;
};
export type PostBecomeApiResponse = /** status 200 Signed in as the target user */ BecomeResponse | BrowserSessionResponse;
export type PostBecomeApiArg = {
	"X-Auth-Mode"?: "session";
	/** Required when a browser session is already active. */
	"X-CSRF-Token"?: string;
	body: {
		user_id: number;
	};
};
export type GetSessionApiResponse = /** status 200 Active session */ BrowserSessionResponse;
export type GetSessionApiArg = {
	origin?: string;
};
export type DeleteSessionApiResponse = unknown;
export type DeleteSessionApiArg = {
	"X-CSRF-Token"?: string;
};
export type PostSessionMigrateApiResponse = unknown;
export type PostSessionMigrateApiArg = {
	origin?: string;
};
export type GetCirclesApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string;
			id: number;
			active: boolean;
		};
	}[];
};
export type GetCirclesApiArg = {
	tenant?: string;
};
export type PostCirclesApiResponse = /** status 201 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string;
			id: number;
			active: boolean;
		};
	}[];
};
export type PostCirclesApiArg = {
	body: {
		name: string;
		tenant: string;
	};
};
export type GetCirclesByIdApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string;
			id: number;
			active: boolean;
		};
	};
};
export type GetCirclesByIdApiArg = {
	id: number;
	tenant?: string;
};
export type PatchCirclesByIdApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string;
			id: number;
			active: boolean;
		};
	}[];
};
export type PatchCirclesByIdApiArg = {
	id: string;
	body: {
		name: string;
		tenant: string;
	};
};
export type DeleteCirclesByIdApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string;
			id: number;
			active: boolean;
		};
	}[];
};
export type DeleteCirclesByIdApiArg = {
	id: string;
	tenant?: string;
};
export type PostClientRequestsApiResponse = unknown;
export type PostClientRequestsApiArg = {
	body: {
		contact: string;
		name: string;
		description: string;
	};
};
export type GetDonutsApiResponse = /** status 200 success */ {
	data: {
		name: string;
		price: number;
		id: number;
		active: boolean;
		logo?: {
			url?: string | null;
			thumb?: {
				url?: string | null;
			};
		};
		description?: string;
		liked?: boolean;
		likes?: {
			id: number;
			profile_id: number;
			created_at?: string;
			likeable_type?: string;
			likeable_id?: number;
		}[];
		available: boolean;
		on_stock?: number;
		supply_days?: number;
		use_remains: boolean;
		expiration_date?: string | null;
		created_at?: string;
		comments?: {
			id: number;
			content: string;
			liked?: boolean;
			likes: number;
			public: boolean;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			profile?: {
				id: number;
				name: string;
				user_name?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
			};
			user_name: string;
			date_string: string;
			date_string_utc?: string;
		}[];
	}[];
};
export type GetDonutsApiArg = {
	tenant?: string;
	all?: string;
	searchText?: string;
	sort?: "alphabet" | "price_asc" | "price_desc" | "newest";
	page?: number;
	perPage?: number;
};
export type PostDonutsApiResponse = /** status 200 success */ {
	data?: {
		name: string;
		price: number;
		id: number;
		active: boolean;
		logo?: {
			url?: string | null;
			thumb?: {
				url?: string | null;
			};
		};
		description?: string;
		liked?: boolean;
		likes?: {
			id: number;
			profile_id: number;
			created_at?: string;
			likeable_type?: string;
			likeable_id?: number;
		}[];
		available: boolean;
		on_stock?: number;
		supply_days?: number;
		use_remains: boolean;
		expiration_date?: string | null;
		created_at?: string;
		comments?: {
			id: number;
			content: string;
			liked?: boolean;
			likes: number;
			public: boolean;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			profile?: {
				id: number;
				name: string;
				user_name?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
			};
			user_name: string;
			date_string: string;
			date_string_utc?: string;
		}[];
	};
};
export type PostDonutsApiArg = {
	body: {
		price: number;
		name: string;
		tenant: string;
		logo: any;
	};
};
export type GetDonutsByIdApiResponse = /** status 200 sends donut */ {
	data?: {
		name: string;
		price: number;
		id: number;
		active: boolean;
		logo?: {
			url?: string | null;
			thumb?: {
				url?: string | null;
			};
		};
		description?: string;
		liked?: boolean;
		likes?: {
			id: number;
			profile_id: number;
			created_at?: string;
			likeable_type?: string;
			likeable_id?: number;
		}[];
		available: boolean;
		on_stock?: number;
		supply_days?: number;
		use_remains: boolean;
		expiration_date?: string | null;
		created_at?: string;
		comments?: {
			id: number;
			content: string;
			liked?: boolean;
			likes: number;
			public: boolean;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			profile?: {
				id: number;
				name: string;
				user_name?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
			};
			user_name: string;
			date_string: string;
			date_string_utc?: string;
		}[];
	};
};
export type GetDonutsByIdApiArg = {
	id: string;
	tenant?: string;
};
export type PutDonutsByIdApiResponse = /** status 200 success */ {
	data?: {
		name: string;
		price: number;
		id: number;
		active: boolean;
		logo?: {
			url?: string | null;
			thumb?: {
				url?: string | null;
			};
		};
		description?: string;
		liked?: boolean;
		likes?: {
			id: number;
			profile_id: number;
			created_at?: string;
			likeable_type?: string;
			likeable_id?: number;
		}[];
		available: boolean;
		on_stock?: number;
		supply_days?: number;
		use_remains: boolean;
		expiration_date?: string | null;
		created_at?: string;
		comments?: {
			id: number;
			content: string;
			liked?: boolean;
			likes: number;
			public: boolean;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			profile?: {
				id: number;
				name: string;
				user_name?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
			};
			user_name: string;
			date_string: string;
			date_string_utc?: string;
		}[];
	};
};
export type PutDonutsByIdApiArg = {
	id: string;
	body: {
		price?: number;
		on_stock?: number;
		supply_days?: number;
		active?: boolean;
		description?: string;
		/** Optional expiration date. Submit an empty value to clear it. */
		expiration_date?: string | null;
		use_remains?: boolean;
		name?: string;
		tenant: string;
		logo?: any;
	};
};
export type GetEventsApiResponse = /** status 200 excludes notifications when exceptNotifications is true */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			content: string;
			event_name: string | null;
			extra_content?: string | null;
			id: number;
			date_string: string;
			date_string_utc?: string;
			profile_id: number;
			user_id: number;
			user_name: string;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			comments: {
				id: number;
				content: string;
				liked?: boolean;
				likes: number;
				public: boolean;
				user_avatar: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				profile?: {
					id: number;
					name: string;
					user_name?: string;
					user_avatar?: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
				};
				user_name: string;
				date_string: string;
				date_string_utc?: string;
			}[];
			comments_count: number;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			editable?: boolean;
			liked: boolean;
			likes: {
				id: number;
				profile_id: number;
				created_at?: string;
				likeable_type?: string;
				likeable_id?: number;
			}[];
			public: boolean;
			is_notify: boolean;
			pinned: boolean;
			pinned_at: (string | null) | null;
			pinned_until: (string | null) | null;
			position: string;
			images: {
				url: string;
				thumb: {
					url: string;
				};
			}[];
			operation?: {
				id: number;
				direction?: number;
				amount?: number;
				deal_type?: string;
				created_at: string;
				created_at_utc?: string;
				to_user_name?: string;
				to_profile?: {
					id: number;
					user_name?: string;
					user_avatar?: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
					position?: string;
				};
			} | null;
		};
	}[];
};
export type GetEventsApiArg = {
	tenant?: string;
	showMine?: string;
	showOnlyNotifications?: string;
	exceptNotifications?: string;
	searchText?: string;
	page?: number;
};
export type GetEventsPinnedApiResponse = /** status 200 returns pinned events readable by the profile, newest pin first */ {
	data: Event[];
};
export type GetEventsPinnedApiArg = {
	tenant?: string;
};
export type GetEventsByIdApiResponse = /** status 200 user can view own private event */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			content: string;
			event_name: string | null;
			extra_content?: string | null;
			id: number;
			date_string: string;
			date_string_utc?: string;
			profile_id: number;
			user_id: number;
			user_name: string;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			comments: {
				id: number;
				content: string;
				liked?: boolean;
				likes: number;
				public: boolean;
				user_avatar: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				profile?: {
					id: number;
					name: string;
					user_name?: string;
					user_avatar?: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
				};
				user_name: string;
				date_string: string;
				date_string_utc?: string;
			}[];
			comments_count: number;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			editable?: boolean;
			liked: boolean;
			likes: {
				id: number;
				profile_id: number;
				created_at?: string;
				likeable_type?: string;
				likeable_id?: number;
			}[];
			public: boolean;
			is_notify: boolean;
			pinned: boolean;
			pinned_at: (string | null) | null;
			pinned_until: (string | null) | null;
			position: string;
			images: {
				url: string;
				thumb: {
					url: string;
				};
			}[];
			operation?: {
				id: number;
				direction?: number;
				amount?: number;
				deal_type?: string;
				created_at: string;
				created_at_utc?: string;
				to_user_name?: string;
				to_profile?: {
					id: number;
					user_name?: string;
					user_avatar?: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
					position?: string;
				};
			} | null;
		};
	};
};
export type GetEventsByIdApiArg = {
	id: string;
	tenant?: string;
};
export type PutEventsByIdApiResponse = unknown;
export type PutEventsByIdApiArg = {
	id: string;
	body: {
		content: string;
		tenant: string;
	};
};
export type PostEventsByIdLikeApiResponse = /** status 200 event unliked */ EventResponse;
export type PostEventsByIdLikeApiArg = {
	id: string;
	body: {
		tenant: string;
	};
};
export type PostEventsByIdCommentsApiResponse = /** status 200 new comment created */ {
	data?: {
		data?: {
			id: string;
			type: string;
			attributes: {
				content: string;
				event_name: string | null;
				extra_content?: string | null;
				id: number;
				date_string: string;
				date_string_utc?: string;
				profile_id: number;
				user_id: number;
				user_name: string;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				comments: {
					id: number;
					content: string;
					liked?: boolean;
					likes: number;
					public: boolean;
					user_avatar: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
					profile?: {
						id: number;
						name: string;
						user_name?: string;
						user_avatar?: {
							url: string | null;
							thumb: {
								url: string | null;
							};
							preview: {
								url: string | null;
							};
						};
					};
					user_name: string;
					date_string: string;
					date_string_utc?: string;
				}[];
				comments_count: number;
				user_avatar: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				editable?: boolean;
				liked: boolean;
				likes: {
					id: number;
					profile_id: number;
					created_at?: string;
					likeable_type?: string;
					likeable_id?: number;
				}[];
				public: boolean;
				is_notify: boolean;
				pinned: boolean;
				pinned_at: (string | null) | null;
				pinned_until: (string | null) | null;
				position: string;
				images: {
					url: string;
					thumb: {
						url: string;
					};
				}[];
				operation?: {
					id: number;
					direction?: number;
					amount?: number;
					deal_type?: string;
					created_at: string;
					created_at_utc?: string;
					to_user_name?: string;
					to_profile?: {
						id: number;
						user_name?: string;
						user_avatar?: {
							url: string | null;
							thumb: {
								url: string | null;
							};
							preview: {
								url: string | null;
							};
						};
						position?: string;
					};
				} | null;
			};
		}[];
	};
};
export type PostEventsByIdCommentsApiArg = {
	id: string;
	body: {
		text: string;
		parent_id?: number;
		tenant: string;
	};
};
export type PostHrChatsByHrChatIdMessagesApiResponse = /** status 201 question queued */ {
	data: HrChatMessage;
};
export type PostHrChatsByHrChatIdMessagesApiArg = {
	tenant?: string;
	hrChatId: number;
	body: {
		text: string;
	};
};
export type PostHrChatsApiResponse = /** status 201 chat created and the first reply queued */ {
	data: HrChat;
};
export type PostHrChatsApiArg = {
	tenant?: string;
	body: {
		/** free-text question; the period is extracted from it */
		text: string;
	};
};
export type GetHrChatsApiResponse = /** status 200 own chats with a pending marker */ {
	data: HrChatListItem[];
};
export type GetHrChatsApiArg = {
	tenant?: string;
};
export type GetHrChatsByIdApiResponse = /** status 200 own chat */ {
	data: HrChat;
};
export type GetHrChatsByIdApiArg = {
	tenant?: string;
	id: number;
};
export type DeleteHrChatsByIdApiResponse = /** status 200 chat hidden from its owner; its messages and token usage are kept */ {
	data: {
		id: number;
	};
};
export type DeleteHrChatsByIdApiArg = {
	tenant?: string;
	id: number;
};
export type GetInvitationsActivationApiResponse = /** status 200 Activation status without recipient details */ {
	data: InvitationActivationStatus;
};
export type GetInvitationsActivationApiArg = {
	token: string;
};
export type PostInvitationsActivationApiResponse = /** status 200 Activated in the inviting tenant */ BrowserSessionResponse;
export type PostInvitationsActivationApiArg = {
	origin?: string;
	invitationActivationRequest: InvitationActivationRequest;
};
export type PostInvitationsByIdCloseApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string;
			caption: string;
			activated: boolean;
			closed: boolean;
			declined: boolean | null;
			logo?: {
				url: string;
				thumb: {
					url: string;
				};
			};
		};
	};
};
export type PostInvitationsByIdCloseApiArg = {
	id: string;
	tenant: string;
};
export type GetInvitationsApiResponse = /** status 200 success */ {
	data?: {
		id: number;
		tenant: {
			id: number;
			name: string;
			caption: string;
			logo: object;
		};
		sent_by: {
			id: number;
			email: string;
			first_name: string;
			last_name: string;
			name: string;
		};
		sent_to: {
			id: number;
			email: string;
			first_name: string;
			last_name: string;
			name: string;
		};
		sent_at: string;
		statuses: {
			activated: boolean;
			declined: boolean | null;
			closed: boolean;
		};
		expiration_date: string | null;
	}[];
};
export type GetInvitationsApiArg = {
	tenant: string;
	searchText?: string;
	page?: number;
	perPage?: number;
	declined?: boolean;
	accepted?: boolean;
	closed?: boolean;
};
export type PostInvitationsApiResponse = unknown;
export type PostInvitationsApiArg = {
	body: {
		email: string;
		first_name: string;
		last_name: string;
		tenant?: string;
		expiration?: string;
	};
};
export type PostInvitationsByIdAcceptApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			default?: boolean;
			user_id: number;
			active: boolean;
			admin: boolean;
			attached?: boolean;
			roles: string[];
			circles: {
				name: string;
				id: number;
				active: boolean;
			}[];
			department?: (object | null) | null;
			position?: (string | null) | null;
			store_admin?: boolean;
			bot?: boolean;
			first_name?: string;
			last_name?: string;
			name?: string;
			email: string;
			locale: string;
			tenant?: string;
			sex?: string;
			tg_code?: (string | null) | null;
			phone?: (string | null) | null;
			contact: (string | null) | null;
			bio: (string | null) | null;
			birthdate: (string | null) | null;
			in_date: (string | null) | null;
			created_at?: string;
			user_avatar?: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			logo?: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			score_total?: number;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			self_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
			distrib_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
		};
	}[];
	meta?: {
		online_count: number;
		team_count: number;
	};
};
export type PostInvitationsByIdAcceptApiArg = {
	id: string;
};
export type PostInvitationsByIdDeclineApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string;
			caption: string;
			activated: boolean;
			closed: boolean;
			declined: boolean | null;
			logo?: {
				url: string;
				thumb: {
					url: string;
				};
			};
		};
	}[];
};
export type PostInvitationsByIdDeclineApiArg = {
	id: string;
};
export type GetInvitationsByIdLinkApiResponse = /** status 200 available invitation */ InvitationLink;
export type GetInvitationsByIdLinkApiArg = {
	id: string;
	tenant: string;
};
export type GetInvitationsResolveApiResponse = /** status 200 available invitation */ {
	data: InvitationReference;
};
export type GetInvitationsResolveApiArg = {
	token: string;
};
export type GetInvitationsMyApiResponse = /** status 200 success */ {
	data?: {
		id: number;
		tenant: {
			id: number;
			name: string;
			caption: string;
			logo: object;
			active_users_count: number;
		};
		sent_by: {
			id: number;
			email: string;
			first_name: string;
			last_name: string;
			name: string;
		};
		sent_to: {
			id: number;
			email: string;
			first_name: string;
			last_name: string;
			name: string;
		};
		sent_at: string;
		statuses: {
			activated: boolean;
			declined: boolean | null;
			closed: boolean;
		};
		expiration_date: string | null;
	}[];
};
export type GetInvitationsMyApiArg = void;
export type GetParticipationCurrentWeekApiResponse = /** status 200 builds current week snapshot when the aggregate row is missing */ {
	week_start: string;
	weekly_score: string;
	weekly_score_scaled: number;
	percentile_available: boolean;
	position_percentile?: string | null;
	current_bucket?: string | null;
	next_bucket?: string | null;
	next_bucket_threshold_score_scaled?: number | null;
	delta_score_to_next_bucket_scaled: number;
	suggestions: {
		type: string;
		count: number;
		estimated_gain_scaled: number;
		message: string;
	}[];
	population_size: number;
	highest_bucket_reached: boolean;
	generated_at: string;
};
export type GetParticipationCurrentWeekApiArg = {
	tenant?: string;
};
export type GetParticipationWeeklyRecognitionCurrentApiResponse = /** status 200 builds current week recognition stats when the aggregate row is missing */ {
	week_start: string;
	week_end: string;
	likes_given_count: number;
	comments_given_count: number;
	sent_donuts_count: number;
	received_donuts_count: number;
};
export type GetParticipationWeeklyRecognitionCurrentApiArg = {
	tenant?: string;
};
export type PostParticipationFeedReadApiResponse = unknown;
export type PostParticipationFeedReadApiArg = {
	tenant?: string;
};
export type GetPluginsApiResponse = /** status 200 success */ {
	data?: TenantPlugin[];
};
export type GetPluginsApiArg = {
	tenant?: string;
};
export type PostPluginsByIdActivateApiResponse = unknown;
export type PostPluginsByIdActivateApiArg = {
	tenant?: string;
	id: number;
};
export type PostPluginsByIdDeactivateApiResponse = unknown;
export type PostPluginsByIdDeactivateApiArg = {
	tenant?: string;
	id: number;
};
export type PatchPluginsByIdApiResponse = unknown;
export type PatchPluginsByIdApiArg = {
	id: number;
	body: {
		plugin_settings?: {
			id?: number;
			value: string | null;
		}[];
		tenant: string;
	};
};
export type GetProfileNotificationsApiResponse = /** status 200 success */ {
	data?: ProfileNotification[];
};
export type GetProfileNotificationsApiArg = {
	tenant?: string;
};
export type PostProfileNotificationsByIdActivateApiResponse = unknown;
export type PostProfileNotificationsByIdActivateApiArg = {
	/** tenant_plugin_id */
	id: number;
	body: {
		tenant: string;
	};
};
export type PostProfileNotificationsByIdDeactivateApiResponse = unknown;
export type PostProfileNotificationsByIdDeactivateApiArg = {
	/** tenant_plugin_id */
	id: number;
	body: {
		tenant: string;
	};
};
export type GetProfilesByProfileIdProfilePicturesApiResponse = /** status 200 success */ {
	data: {
		id: number;
		caption: (string | null) | null;
		profile_id: number;
		user_id: number;
		image: {
			url: string | null;
			thumb: {
				url: string | null;
			};
			preview: {
				url: string | null;
			};
		};
		likes_count: number;
		comments_count: number;
		liked: boolean;
		comments: {
			id: number;
			parent_id?: number | null;
			content: string;
			likes: any;
			public: boolean;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			user_name: string;
			position?: (string | null) | null;
			profile: {
				id: number;
				name: string;
				user_avatar: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
			};
			date_string: string;
			date_string_utc: string;
		}[];
		created_at: string;
		updated_at: string;
	}[];
};
export type GetProfilesByProfileIdProfilePicturesApiArg = {
	profileId: number;
	tenant?: string;
};
export type PostProfilesByProfileIdProfilePicturesApiResponse = /** status 200 success */ {
	data: {
		id: number;
		caption: (string | null) | null;
		profile_id: number;
		user_id: number;
		image: {
			url: string | null;
			thumb: {
				url: string | null;
			};
			preview: {
				url: string | null;
			};
		};
		likes_count: number;
		comments_count: number;
		liked: boolean;
		comments: {
			id: number;
			parent_id?: number | null;
			content: string;
			likes: any;
			public: boolean;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			user_name: string;
			position?: (string | null) | null;
			profile: {
				id: number;
				name: string;
				user_avatar: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
			};
			date_string: string;
			date_string_utc: string;
		}[];
		created_at: string;
		updated_at: string;
	};
};
export type PostProfilesByProfileIdProfilePicturesApiArg = {
	profileId: number;
	body: {
		tenant: string;
		caption?: string;
		uploaded_image: any;
	};
};
export type GetProfilePicturesByIdApiResponse = /** status 200 success */ {
	data: {
		id: number;
		caption: (string | null) | null;
		profile_id: number;
		user_id: number;
		image: {
			url: string | null;
			thumb: {
				url: string | null;
			};
			preview: {
				url: string | null;
			};
		};
		likes_count: number;
		comments_count: number;
		liked: boolean;
		comments: {
			id: number;
			parent_id?: number | null;
			content: string;
			likes: any;
			public: boolean;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			user_name: string;
			position?: (string | null) | null;
			profile: {
				id: number;
				name: string;
				user_avatar: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
			};
			date_string: string;
			date_string_utc: string;
		}[];
		created_at: string;
		updated_at: string;
	};
};
export type GetProfilePicturesByIdApiArg = {
	id: number;
	tenant?: string;
};
export type DeleteProfilePicturesByIdApiResponse = /** status 200 owner deletes own picture */ {
	success: boolean;
};
export type DeleteProfilePicturesByIdApiArg = {
	id: number;
	tenant?: string;
};
export type PostProfilePicturesByIdLikeApiResponse = /** status 200 success */ {
	data: {
		id: number;
		caption: (string | null) | null;
		profile_id: number;
		user_id: number;
		image: {
			url: string | null;
			thumb: {
				url: string | null;
			};
			preview: {
				url: string | null;
			};
		};
		likes_count: number;
		comments_count: number;
		liked: boolean;
		comments: {
			id: number;
			parent_id?: number | null;
			content: string;
			likes: any;
			public: boolean;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			user_name: string;
			position?: (string | null) | null;
			profile: {
				id: number;
				name: string;
				user_avatar: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
			};
			date_string: string;
			date_string_utc: string;
		}[];
		created_at: string;
		updated_at: string;
	};
};
export type PostProfilePicturesByIdLikeApiArg = {
	id: number;
	tenant?: string;
};
export type GetProfilePicturesByIdImageAndVersionApiResponse = unknown;
export type GetProfilePicturesByIdImageAndVersionApiArg = {
	id: number;
	/** :
	 * `thumb`
	 * `preview`
	 */
	version: string;
	tenant?: string;
};
export type PostProfilePicturesByProfilePictureIdCommentsApiResponse = /** status 200 success */ {
	data: {
		id: number;
		caption: (string | null) | null;
		profile_id: number;
		user_id: number;
		image: {
			url: string | null;
			thumb: {
				url: string | null;
			};
			preview: {
				url: string | null;
			};
		};
		likes_count: number;
		comments_count: number;
		liked: boolean;
		comments: {
			id: number;
			parent_id?: number | null;
			content: string;
			likes: any;
			public: boolean;
			user_avatar: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			user_name: string;
			position?: (string | null) | null;
			profile: {
				id: number;
				name: string;
				user_avatar: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
			};
			date_string: string;
			date_string_utc: string;
		}[];
		created_at: string;
		updated_at: string;
	};
};
export type PostProfilePicturesByProfilePictureIdCommentsApiArg = {
	profilePictureId: number;
	tenant?: string;
	text?: string;
	parentId?: number;
};
export type GetProfileApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			default?: boolean;
			user_id: number;
			active: boolean;
			admin: boolean;
			attached?: boolean;
			roles: string[];
			circles: {
				name: string;
				id: number;
				active: boolean;
			}[];
			department?: (object | null) | null;
			position?: (string | null) | null;
			store_admin?: boolean;
			bot?: boolean;
			first_name?: string;
			last_name?: string;
			name?: string;
			email: string;
			locale: string;
			tenant?: string;
			sex?: string;
			tg_code?: (string | null) | null;
			phone?: (string | null) | null;
			contact: (string | null) | null;
			bio: (string | null) | null;
			birthdate: (string | null) | null;
			in_date: (string | null) | null;
			created_at?: string;
			user_avatar?: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			logo?: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			score_total?: number;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			self_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
			distrib_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
		} & CurrentProfilePermissions;
		relationships?: {
			user?: {
				data: {
					id: string;
					type: string;
				};
			};
		};
	};
	included?: {
		id: string;
		type: "user";
		attributes: {
			id: number;
			email: string;
			last_name: string;
			first_name: string;
			locale?: string;
			sex: string;
			notes?: (string | null) | null;
			email_confirmed: boolean;
			name: string;
			last_seen_at: (string | null) | null;
			is_online: boolean;
		};
	}[];
};
export type GetProfileApiArg = {
	tenant?: string;
};
export type GetProfilesByIdApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			default?: boolean;
			user_id: number;
			active: boolean;
			admin: boolean;
			attached?: boolean;
			roles: string[];
			circles: {
				name: string;
				id: number;
				active: boolean;
			}[];
			department?: (object | null) | null;
			position?: (string | null) | null;
			store_admin?: boolean;
			bot?: boolean;
			first_name?: string;
			last_name?: string;
			name?: string;
			email: string;
			locale: string;
			tenant?: string;
			sex?: string;
			tg_code?: (string | null) | null;
			phone?: (string | null) | null;
			contact: (string | null) | null;
			bio: (string | null) | null;
			birthdate: (string | null) | null;
			in_date: (string | null) | null;
			created_at?: string;
			user_avatar?: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			logo?: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			score_total?: number;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			self_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
			distrib_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
		};
		relationships?: {
			user?: {
				data: {
					id: string;
					type: string;
				};
			};
		};
	};
	included?: {
		id: string;
		type: "user";
		attributes: {
			id: number;
			email: string;
			last_name: string;
			first_name: string;
			locale?: string;
			sex: string;
			notes?: (string | null) | null;
			email_confirmed: boolean;
			name: string;
			last_seen_at: (string | null) | null;
			is_online: boolean;
		};
	}[];
};
export type GetProfilesByIdApiArg = {
	id: string;
	tenant?: string;
};
export type PutProfilesByIdApiResponse = /** status 200 admin updates another tenant user without email param */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			default?: boolean;
			user_id: number;
			active: boolean;
			admin: boolean;
			attached?: boolean;
			roles: string[];
			circles: {
				name: string;
				id: number;
				active: boolean;
			}[];
			department?: (object | null) | null;
			position?: (string | null) | null;
			store_admin?: boolean;
			bot?: boolean;
			first_name?: string;
			last_name?: string;
			name?: string;
			email: string;
			locale: string;
			tenant?: string;
			sex?: string;
			tg_code?: (string | null) | null;
			phone?: (string | null) | null;
			contact: (string | null) | null;
			bio: (string | null) | null;
			birthdate: (string | null) | null;
			in_date: (string | null) | null;
			created_at?: string;
			user_avatar?: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			logo?: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			score_total?: number;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			self_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
			distrib_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
		};
		relationships?: {
			user?: {
				data: {
					id: string;
					type: string;
				};
			};
		};
	};
	included?: {
		id: string;
		type: "user";
		attributes: {
			id: number;
			email: string;
			last_name: string;
			first_name: string;
			locale?: string;
			sex: string;
			notes?: (string | null) | null;
			email_confirmed: boolean;
			name: string;
			last_seen_at: (string | null) | null;
			is_online: boolean;
		};
	}[];
};
export type PutProfilesByIdApiArg = {
	id: string;
	body: {
		email?: string;
		first_name?: string;
		last_name?: string;
		department_id?: number | null;
		position?: string;
		admin?: boolean;
		active?: boolean;
		roles?: string[];
		tenant?: string;
	};
};
export type PostProfilesByIdSetActivityApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			default?: boolean;
			user_id: number;
			active: boolean;
			admin: boolean;
			attached?: boolean;
			roles: string[];
			circles: {
				name: string;
				id: number;
				active: boolean;
			}[];
			department?: (object | null) | null;
			position?: (string | null) | null;
			store_admin?: boolean;
			bot?: boolean;
			first_name?: string;
			last_name?: string;
			name?: string;
			email: string;
			locale: string;
			tenant?: string;
			sex?: string;
			tg_code?: (string | null) | null;
			phone?: (string | null) | null;
			contact: (string | null) | null;
			bio: (string | null) | null;
			birthdate: (string | null) | null;
			in_date: (string | null) | null;
			created_at?: string;
			user_avatar?: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			logo?: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			score_total?: number;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			self_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
			distrib_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
		};
	}[];
	meta?: {
		online_count: number;
		team_count: number;
	};
};
export type PostProfilesByIdSetActivityApiArg = {
	id: number;
	body: {
		active?: boolean;
		tenant?: string;
	};
};
export type GetProfilesApiResponse = /** status 200 success */ {
	data: {
		id: number;
		default?: boolean;
		user_id: number;
		active: boolean;
		admin: boolean;
		attached?: boolean;
		roles: string[];
		circles: {
			name: string;
			id: number;
			active: boolean;
		}[];
		department?: (object | null) | null;
		position?: (string | null) | null;
		store_admin?: boolean;
		bot?: boolean;
		first_name?: string;
		last_name?: string;
		name?: string;
		email: string;
		locale: string;
		tenant?: string;
		sex?: string;
		tg_code?: (string | null) | null;
		phone?: (string | null) | null;
		contact: (string | null) | null;
		bio: (string | null) | null;
		birthdate: (string | null) | null;
		in_date: (string | null) | null;
		created_at?: string;
		user_avatar?: {
			url: string | null;
			thumb: {
				url: string | null;
			};
			preview: {
				url: string | null;
			};
		};
		logo?: {
			url?: string | null;
			thumb?: {
				url?: string | null;
			};
		};
		score_total?: number;
		last_seen_at: (string | null) | null;
		is_online: boolean;
		self_account?: {
			id?: number;
			tenant_id?: number;
			profile_id?: number;
		};
		distrib_account?: {
			id?: number;
			tenant_id?: number;
			profile_id?: number;
		};
	}[];
	meta: {
		online_count: number;
		team_count: number;
	};
};
export type GetProfilesApiArg = {
	tenant?: string;
	showBalance?: boolean;
	showScore?: boolean;
	showSent?: boolean;
	searchText?: string;
	sort?: "alphabet" | "newest";
	page?: number;
	perPage?: number;
};
export type GetReportsProfilesApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			default?: boolean;
			user_id: number;
			active: boolean;
			admin: boolean;
			attached?: boolean;
			roles: string[];
			circles: {
				name: string;
				id: number;
				active: boolean;
			}[];
			department?: (object | null) | null;
			position?: (string | null) | null;
			store_admin?: boolean;
			bot?: boolean;
			first_name?: string;
			last_name?: string;
			name?: string;
			email: string;
			locale: string;
			tenant?: string;
			sex?: string;
			tg_code?: (string | null) | null;
			phone?: (string | null) | null;
			contact: (string | null) | null;
			bio: (string | null) | null;
			birthdate: (string | null) | null;
			in_date: (string | null) | null;
			created_at?: string;
			user_avatar?: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			logo?: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			score_total?: number;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			self_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
			distrib_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
		};
	}[];
	meta?: {
		online_count: number;
		team_count: number;
	};
};
export type GetReportsProfilesApiArg = {
	tenant?: string;
	/** Value that will be displayed as reported  in score_total field */
	reportType?: "show_balance" | "show_score" | "show_sent";
	dateFrom?: string;
	/** Search string */
	dateTo?: string;
	searchText?: string;
};
export type GetRequestsApiResponse = /** status 200 success */ {
	data?: {
		id: number;
		name: string;
		public_uid?: string;
		donut_name: string;
		created_at: string;
		updated_at: string;
		status: number;
		date_used?: (string | null) | null;
		deleted?: boolean;
		donut: {
			name: string;
			price: number;
			id: number;
			active: boolean;
			logo: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			description: string;
			liked: boolean;
			likes: {
				id: number;
				profile_id: number;
				created_at?: string;
				likeable_type?: string;
				likeable_id?: number;
			}[];
			available: boolean;
			on_stock: number;
			supply_days: number;
			use_remains: boolean;
			expiration_date: string | null;
			created_at: string;
			comments: {
				id: number;
				content: string;
				liked?: boolean;
				likes: number;
				public: boolean;
				user_avatar: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				profile?: {
					id: number;
					name: string;
					user_name?: string;
					user_avatar?: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
				};
				user_name: string;
				date_string: string;
				date_string_utc?: string;
			}[];
		};
		profile: {
			id: number;
			default?: boolean;
			user_id: number;
			active: boolean;
			admin: boolean;
			attached?: boolean;
			roles: string[];
			circles: {
				name: string;
				id: number;
				active: boolean;
			}[];
			department?: (object | null) | null;
			position?: (string | null) | null;
			store_admin?: boolean;
			bot?: boolean;
			first_name?: string;
			last_name?: string;
			name?: string;
			email: string;
			locale: string;
			tenant?: string;
			sex?: string;
			tg_code?: (string | null) | null;
			phone?: (string | null) | null;
			contact: (string | null) | null;
			bio: (string | null) | null;
			birthdate: (string | null) | null;
			in_date: (string | null) | null;
			created_at?: string;
			user_avatar?: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			logo?: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			score_total?: number;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			self_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
			distrib_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
		};
		enabled?: (boolean | null) | null;
	}[];
};
export type GetRequestsApiArg = {
	active?: boolean;
	archive?: boolean;
	incoming?: boolean;
	my?: boolean;
	tenant: string;
	page?: number;
	perPage?: number;
	search?: string;
};
export type PostRequestsApiResponse = /** status 201 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			name: string;
			public_uid?: string;
			donut_name: string;
			created_at: string;
			updated_at: string;
			status: number;
			date_used?: (string | null) | null;
			deleted?: boolean;
			donut: {
				name: string;
				price: number;
				id: number;
				active: boolean;
				logo: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				description: string;
				liked: boolean;
				likes: {
					id: number;
					profile_id: number;
					created_at?: string;
					likeable_type?: string;
					likeable_id?: number;
				}[];
				available: boolean;
				on_stock: number;
				supply_days: number;
				use_remains: boolean;
				expiration_date: string | null;
				created_at: string;
				comments: {
					id: number;
					content: string;
					liked?: boolean;
					likes: number;
					public: boolean;
					user_avatar: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
					profile?: {
						id: number;
						name: string;
						user_name?: string;
						user_avatar?: {
							url: string | null;
							thumb: {
								url: string | null;
							};
							preview: {
								url: string | null;
							};
						};
					};
					user_name: string;
					date_string: string;
					date_string_utc?: string;
				}[];
			};
			profile: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
			enabled?: (boolean | null) | null;
		};
	}[];
};
export type PostRequestsApiArg = {
	body: {
		donut_id?: number;
		tenant?: string;
	};
};
export type PostRequestsActivateApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			name: string;
			public_uid?: string;
			donut_name: string;
			created_at: string;
			updated_at: string;
			status: number;
			date_used?: (string | null) | null;
			deleted?: boolean;
			donut: {
				name: string;
				price: number;
				id: number;
				active: boolean;
				logo: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				description: string;
				liked: boolean;
				likes: {
					id: number;
					profile_id: number;
					created_at?: string;
					likeable_type?: string;
					likeable_id?: number;
				}[];
				available: boolean;
				on_stock: number;
				supply_days: number;
				use_remains: boolean;
				expiration_date: string | null;
				created_at: string;
				comments: {
					id: number;
					content: string;
					liked?: boolean;
					likes: number;
					public: boolean;
					user_avatar: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
					profile?: {
						id: number;
						name: string;
						user_name?: string;
						user_avatar?: {
							url: string | null;
							thumb: {
								url: string | null;
							};
							preview: {
								url: string | null;
							};
						};
					};
					user_name: string;
					date_string: string;
					date_string_utc?: string;
				}[];
			};
			profile: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
			enabled?: (boolean | null) | null;
		};
	}[];
};
export type PostRequestsActivateApiArg = {
	body: {
		id?: number;
		tenant?: string;
	};
};
export type PostRequestsRefundApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			name: string;
			public_uid?: string;
			donut_name: string;
			created_at: string;
			updated_at: string;
			status: number;
			date_used?: (string | null) | null;
			deleted?: boolean;
			donut: {
				name: string;
				price: number;
				id: number;
				active: boolean;
				logo: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				description: string;
				liked: boolean;
				likes: {
					id: number;
					profile_id: number;
					created_at?: string;
					likeable_type?: string;
					likeable_id?: number;
				}[];
				available: boolean;
				on_stock: number;
				supply_days: number;
				use_remains: boolean;
				expiration_date: string | null;
				created_at: string;
				comments: {
					id: number;
					content: string;
					liked?: boolean;
					likes: number;
					public: boolean;
					user_avatar: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
					profile?: {
						id: number;
						name: string;
						user_name?: string;
						user_avatar?: {
							url: string | null;
							thumb: {
								url: string | null;
							};
							preview: {
								url: string | null;
							};
						};
					};
					user_name: string;
					date_string: string;
					date_string_utc?: string;
				}[];
			};
			profile: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
			enabled?: (boolean | null) | null;
		};
	}[];
};
export type PostRequestsRefundApiArg = {
	body: {
		id?: number;
		tenant?: string;
	};
};
export type PostRequestsRollbackApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			name: string;
			public_uid?: string;
			donut_name: string;
			created_at: string;
			updated_at: string;
			status: number;
			date_used?: (string | null) | null;
			deleted?: boolean;
			donut: {
				name: string;
				price: number;
				id: number;
				active: boolean;
				logo: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				description: string;
				liked: boolean;
				likes: {
					id: number;
					profile_id: number;
					created_at?: string;
					likeable_type?: string;
					likeable_id?: number;
				}[];
				available: boolean;
				on_stock: number;
				supply_days: number;
				use_remains: boolean;
				expiration_date: string | null;
				created_at: string;
				comments: {
					id: number;
					content: string;
					liked?: boolean;
					likes: number;
					public: boolean;
					user_avatar: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
					profile?: {
						id: number;
						name: string;
						user_name?: string;
						user_avatar?: {
							url: string | null;
							thumb: {
								url: string | null;
							};
							preview: {
								url: string | null;
							};
						};
					};
					user_name: string;
					date_string: string;
					date_string_utc?: string;
				}[];
			};
			profile: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
			enabled?: (boolean | null) | null;
		};
	}[];
};
export type PostRequestsRollbackApiArg = {
	body: {
		id?: number;
		tenant?: string;
	};
};
export type PostRequestsCloseApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			name: string;
			public_uid?: string;
			donut_name: string;
			created_at: string;
			updated_at: string;
			status: number;
			date_used?: (string | null) | null;
			deleted?: boolean;
			donut: {
				name: string;
				price: number;
				id: number;
				active: boolean;
				logo: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				description: string;
				liked: boolean;
				likes: {
					id: number;
					profile_id: number;
					created_at?: string;
					likeable_type?: string;
					likeable_id?: number;
				}[];
				available: boolean;
				on_stock: number;
				supply_days: number;
				use_remains: boolean;
				expiration_date: string | null;
				created_at: string;
				comments: {
					id: number;
					content: string;
					liked?: boolean;
					likes: number;
					public: boolean;
					user_avatar: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
					profile?: {
						id: number;
						name: string;
						user_name?: string;
						user_avatar?: {
							url: string | null;
							thumb: {
								url: string | null;
							};
							preview: {
								url: string | null;
							};
						};
					};
					user_name: string;
					date_string: string;
					date_string_utc?: string;
				}[];
			};
			profile: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
			enabled?: (boolean | null) | null;
		};
	}[];
};
export type PostRequestsCloseApiArg = {
	body: {
		id?: number;
		tenant?: string;
	};
};
export type GetRequestsLegacyApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			name: string;
			public_uid?: string;
			donut_name: string;
			created_at: string;
			updated_at: string;
			status: number;
			date_used?: (string | null) | null;
			deleted?: boolean;
			donut: {
				name: string;
				price: number;
				id: number;
				active: boolean;
				logo: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				description: string;
				liked: boolean;
				likes: {
					id: number;
					profile_id: number;
					created_at?: string;
					likeable_type?: string;
					likeable_id?: number;
				}[];
				available: boolean;
				on_stock: number;
				supply_days: number;
				use_remains: boolean;
				expiration_date: string | null;
				created_at: string;
				comments: {
					id: number;
					content: string;
					liked?: boolean;
					likes: number;
					public: boolean;
					user_avatar: {
						url: string | null;
						thumb: {
							url: string | null;
						};
						preview: {
							url: string | null;
						};
					};
					profile?: {
						id: number;
						name: string;
						user_name?: string;
						user_avatar?: {
							url: string | null;
							thumb: {
								url: string | null;
							};
							preview: {
								url: string | null;
							};
						};
					};
					user_name: string;
					date_string: string;
					date_string_utc?: string;
				}[];
			};
			profile: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
			enabled?: (boolean | null) | null;
		};
	}[];
};
export type GetRequestsLegacyApiArg = {
	tenant: string;
};
export type GetRequestsMetricsApiResponse = /** status 200 success */ {
	data?: {
		incoming: number;
		active: number;
	};
};
export type GetRequestsMetricsApiArg = {
	tenant: string;
	my?: boolean;
	search?: string;
};
export type GetRequestsExportApiResponse = unknown;
export type GetRequestsExportApiArg = {
	tenant: string;
	active?: boolean;
	archive?: boolean;
	incoming?: boolean;
	my?: boolean;
	search?: string;
};
export type GetDonutsSchedulersApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string | null;
			comment?: string | null;
			id: number;
			active: boolean;
			day?: number | null;
			weekday?: number | null;
			burn_old?: boolean | null;
			every?: string;
			execute_time?: string | null;
			time_in_seconds?: number | null;
			timezone?: string | null;
			profile?: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
		};
	}[];
};
export type GetDonutsSchedulersApiArg = {
	tenant?: string;
};
export type PostDonutsSchedulersApiResponse = /** status 201 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string | null;
			comment?: string | null;
			id: number;
			active: boolean;
			day?: number | null;
			weekday?: number | null;
			burn_old?: boolean | null;
			every?: string;
			execute_time?: string | null;
			time_in_seconds?: number | null;
			timezone?: string | null;
			profile?: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
		};
	}[];
};
export type PostDonutsSchedulersApiArg = {
	body: {
		name: string;
		tenant: string;
		amount: number;
		every: string;
		comment: string;
		burn_old?: boolean;
		day?: number;
		weekday?: number;
		execute_time?: string;
		time_in_seconds?: number;
		timezone?: string;
	};
};
export type GetDonutsSchedulersByIdApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string | null;
			comment?: string | null;
			id: number;
			active: boolean;
			day?: number | null;
			weekday?: number | null;
			burn_old?: boolean | null;
			every?: string;
			execute_time?: string | null;
			time_in_seconds?: number | null;
			timezone?: string | null;
			profile?: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
		};
	};
};
export type GetDonutsSchedulersByIdApiArg = {
	id: number;
	tenant?: string;
};
export type PatchDonutsSchedulersByIdApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string | null;
			comment?: string | null;
			id: number;
			active: boolean;
			day?: number | null;
			weekday?: number | null;
			burn_old?: boolean | null;
			every?: string;
			execute_time?: string | null;
			time_in_seconds?: number | null;
			timezone?: string | null;
			profile?: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
		};
	}[];
};
export type PatchDonutsSchedulersByIdApiArg = {
	id: string;
	body: {
		name: string;
		tenant: string;
	};
};
export type DeleteDonutsSchedulersByIdApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			name: string | null;
			comment?: string | null;
			id: number;
			active: boolean;
			day?: number | null;
			weekday?: number | null;
			burn_old?: boolean | null;
			every?: string;
			execute_time?: string | null;
			time_in_seconds?: number | null;
			timezone?: string | null;
			profile?: {
				id: number;
				default?: boolean;
				user_id: number;
				active: boolean;
				admin: boolean;
				attached?: boolean;
				roles: string[];
				circles: {
					name: string;
					id: number;
					active: boolean;
				}[];
				department?: (object | null) | null;
				position?: (string | null) | null;
				store_admin?: boolean;
				bot?: boolean;
				first_name?: string;
				last_name?: string;
				name?: string;
				email: string;
				locale: string;
				tenant?: string;
				sex?: string;
				tg_code?: (string | null) | null;
				phone?: (string | null) | null;
				contact: (string | null) | null;
				bio: (string | null) | null;
				birthdate: (string | null) | null;
				in_date: (string | null) | null;
				created_at?: string;
				user_avatar?: {
					url: string | null;
					thumb: {
						url: string | null;
					};
					preview: {
						url: string | null;
					};
				};
				logo?: {
					url?: string | null;
					thumb?: {
						url?: string | null;
					};
				};
				score_total?: number;
				last_seen_at: (string | null) | null;
				is_online: boolean;
				self_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
				distrib_account?: {
					id?: number;
					tenant_id?: number;
					profile_id?: number;
				};
			};
		};
	}[];
};
export type DeleteDonutsSchedulersByIdApiArg = {
	id: string;
	tenant?: string;
};
export type GetStatusApiResponse = /** status 200 application and database are ready */ {
	status: "ok";
	database: "ok";
	migrations: "ok";
};
export type GetStatusApiArg = void;
export type GetSystemNotificationsApiResponse = /** status 200 personal feed */ SystemNotificationFeed;
export type GetSystemNotificationsApiArg = {
	tenant: string;
	beforeId?: number;
};
export type GetSystemNotificationsUnreadApiResponse = /** status 200 personal unread feed */ SystemNotificationFeed;
export type GetSystemNotificationsUnreadApiArg = {
	tenant: string;
	beforeId?: number;
};
export type PatchSystemNotificationsReadAllApiResponse = unknown;
export type PatchSystemNotificationsReadAllApiArg = {
	tenant: string;
};
export type PatchSystemNotificationsByIdReadApiResponse = /** status 200 notification marked as read */ {
	data: SystemNotification;
};
export type PatchSystemNotificationsByIdReadApiArg = {
	tenant: string;
	id: number;
};
export type GetTelegramChatApiResponse = /** status 200 telegram chat not found will return empty object */ {
	id?: number;
	chat_id?: string;
	username?: (string | null) | null;
	last_message?: (string | null) | null;
	next?: (string | null) | null;
	next_params?: (object | null) | null;
	user_id?: number;
	created_at?: string;
	updated_at?: string;
	error: string;
};
export type GetTelegramChatApiArg = void;
export type PostTenantPluginsApiResponse = unknown;
export type PostTenantPluginsApiArg = {
	body: {
		tenant: string;
		plugin_id: number;
	};
};
export type PatchTenantPluginsByIdApiResponse = unknown;
export type PatchTenantPluginsByIdApiArg = {
	/** plugin_id */
	id: number;
	body: {
		tenant: string;
		active: boolean;
		default_state?: boolean;
		tenant_settings?: {
			[key: string]: any;
		};
	};
};
export type PostTenantsByTenantNameJoinApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			default?: boolean;
			user_id: number;
			active: boolean;
			admin: boolean;
			attached?: boolean;
			roles: string[];
			circles: {
				name: string;
				id: number;
				active: boolean;
			}[];
			department?: (object | null) | null;
			position?: (string | null) | null;
			store_admin?: boolean;
			bot?: boolean;
			first_name?: string;
			last_name?: string;
			name?: string;
			email: string;
			locale: string;
			tenant?: string;
			sex?: string;
			tg_code?: (string | null) | null;
			phone?: (string | null) | null;
			contact: (string | null) | null;
			bio: (string | null) | null;
			birthdate: (string | null) | null;
			in_date: (string | null) | null;
			created_at?: string;
			user_avatar?: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			logo?: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			score_total?: number;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			self_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
			distrib_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
		};
	}[];
	meta?: {
		online_count: number;
		team_count: number;
	};
};
export type PostTenantsByTenantNameJoinApiArg = {
	tenantName: string;
};
export type GetTenantCurrentApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			name: string;
			caption?: string | null;
			active: boolean;
			created_at: string;
			updated_at: string;
			domain: string;
			birthday_message?: string;
			demo: boolean;
			attached?: boolean | null;
			deactivated?: boolean | null;
			logo: {
				url: string;
				thumb: {
					url: string;
				};
			};
			welcome_points: number;
			welcome_donuts: number;
			email_notification: boolean;
			birthday_donuts: number;
			birthday_points: number;
			join_to_project_donuts: number;
			join_to_company_donuts: number;
			join_to_project_points: number;
			join_to_company_points: number;
			use_departments: boolean;
			test?: boolean;
			feature_flags?: string[];
		};
	};
};
export type GetTenantCurrentApiArg = {
	tenant?: string;
};
export type PutTenantCurrentApiResponse = /** status 200 success */ {
	data?: {
		id: string;
		type: string;
		attributes: {
			id: number;
			name: string;
			caption?: string | null;
			active: boolean;
			created_at: string;
			updated_at: string;
			domain: string;
			birthday_message?: string;
			demo: boolean;
			attached?: boolean | null;
			deactivated?: boolean | null;
			logo: {
				url: string;
				thumb: {
					url: string;
				};
			};
			welcome_points: number;
			welcome_donuts: number;
			email_notification: boolean;
			birthday_donuts: number;
			birthday_points: number;
			join_to_project_donuts: number;
			join_to_company_donuts: number;
			join_to_project_points: number;
			join_to_company_points: number;
			use_departments: boolean;
			test?: boolean;
			feature_flags?: string[];
		};
	};
};
export type PutTenantCurrentApiArg = {
	body: {
		id: number;
		name: string;
		tenant: string;
		caption?: string | null;
		active: boolean;
		created_at: string;
		updated_at: string;
		domain: string;
		demo: boolean;
		logo?: any;
		welcome_points: number;
		welcome_donuts: number;
		email_notification: boolean;
		birthday_donuts: number;
		birthday_points: number;
		birthday_message?: string | null;
		join_to_project_donuts: number;
		join_to_company_donuts: number;
		join_to_project_points: number;
		join_to_company_points: number;
		use_departments: boolean;
		test?: boolean;
	};
};
export type GetTenantsAccessibleApiResponse = /** status 200 success */ {
	data?: {
		id: number;
		name: string;
		caption?: string | null;
		active: boolean;
		created_at: string;
		updated_at: string;
		domain: string;
		birthday_message?: string;
		demo: boolean;
		attached?: boolean | null;
		deactivated?: boolean | null;
		logo: {
			url: string;
			thumb: {
				url: string;
			};
		};
		welcome_points: number;
		welcome_donuts: number;
		email_notification: boolean;
		birthday_donuts: number;
		birthday_points: number;
		join_to_project_donuts: number;
		join_to_company_donuts: number;
		join_to_project_points: number;
		join_to_company_points: number;
		use_departments: boolean;
		test?: boolean;
		feature_flags?: string[];
	}[];
};
export type GetTenantsAccessibleApiArg = void;
export type GetTenantsApiResponse = /** status 200 success */ {
	data?: {
		id: number;
		name: string;
		caption?: string | null;
		active: boolean;
		created_at: string;
		updated_at: string;
		domain: string;
		birthday_message?: string;
		demo: boolean;
		attached?: boolean | null;
		deactivated?: boolean | null;
		logo: {
			url: string;
			thumb: {
				url: string;
			};
		};
		welcome_points: number;
		welcome_donuts: number;
		email_notification: boolean;
		birthday_donuts: number;
		birthday_points: number;
		join_to_project_donuts: number;
		join_to_company_donuts: number;
		join_to_project_points: number;
		join_to_company_points: number;
		use_departments: boolean;
		test?: boolean;
		feature_flags?: string[];
	}[];
};
export type GetTenantsApiArg = void;
export type GetTiesApiResponse = /** status 200 success */ {
	from_id?: number;
	to_id?: number;
	id?: null;
}[];
export type GetTiesApiArg = {
	tenant?: string;
	dateFrom?: string;
	dateTo?: string;
};
export type PostUserActivityHeartbeatApiResponse = /** status 200 success */ {
	last_seen_at: string | null;
};
export type PostUserActivityHeartbeatApiArg = {
	tenant?: string;
};
export type PostAvatarsApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id: number;
			default?: boolean;
			user_id: number;
			active: boolean;
			admin: boolean;
			attached?: boolean;
			roles: string[];
			circles: {
				name: string;
				id: number;
				active: boolean;
			}[];
			department?: (object | null) | null;
			position?: (string | null) | null;
			store_admin?: boolean;
			bot?: boolean;
			first_name?: string;
			last_name?: string;
			name?: string;
			email: string;
			locale: string;
			tenant?: string;
			sex?: string;
			tg_code?: (string | null) | null;
			phone?: (string | null) | null;
			contact: (string | null) | null;
			bio: (string | null) | null;
			birthdate: (string | null) | null;
			in_date: (string | null) | null;
			created_at?: string;
			user_avatar?: {
				url: string | null;
				thumb: {
					url: string | null;
				};
				preview: {
					url: string | null;
				};
			};
			logo?: {
				url?: string | null;
				thumb?: {
					url?: string | null;
				};
			};
			score_total?: number;
			last_seen_at: (string | null) | null;
			is_online: boolean;
			self_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
			distrib_account?: {
				id?: number;
				tenant_id?: number;
				profile_id?: number;
			};
		};
		relationships?: {
			user?: {
				data: {
					id: string;
					type: string;
				};
			};
		};
	};
	included?: {
		id: string;
		type: "user";
		attributes: {
			id: number;
			email: string;
			last_name: string;
			first_name: string;
			locale?: string;
			sex: string;
			notes?: (string | null) | null;
			email_confirmed: boolean;
			name: string;
			last_seen_at: (string | null) | null;
			is_online: boolean;
		};
	}[];
};
export type PostAvatarsApiArg = {
	body: {
		id: number;
		tenant: string;
		uploaded_image: any;
	};
};
export type PostUsersSetNewEmailApiResponse = /** status 200 success */ {
	pending_email: string;
	email_sent: boolean;
};
export type PostUsersSetNewEmailApiArg = {
	body: {
		email: string;
	};
};
export type PostRegisterApiResponse = unknown;
export type PostRegisterApiArg = {
	body: {
		email: string;
		first_name: string;
		last_name: string;
		password: string;
	};
};
export type PostConfirmEmailApiResponse = /** status 201 success */ LegacyConfirmEmailResponse | BrowserSessionResponse;
export type PostConfirmEmailApiArg = {
	"X-Auth-Mode"?: "session";
	/** Required when a browser session is already active. */
	"X-CSRF-Token"?: string;
	body: {
		token: string;
	};
};
export type GetConfirmEmailApiResponse = /** status 200 receives user */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id?: number;
			type?: string;
			email?: string;
			last_name?: string;
			first_name?: string;
			locale?: string;
			sex?: string;
			note?: string;
			email_confirmed?: boolean;
			name?: string;
			last_seen_at?: (string | null) | null;
			is_online?: boolean;
		};
	};
};
export type GetConfirmEmailApiArg = {
	token?: string;
};
export type PostDemoAuthenticateApiResponse = /** status 200 success */ LegacyAuthenticationResponse | BrowserSessionResponse;
export type PostDemoAuthenticateApiArg = {
	"X-Auth-Mode"?: "session";
	/** Required when a browser session is already active. */
	"X-CSRF-Token"?: string;
};
export type PostAuthenticateApiResponse = /** status 200 success */ LegacyAuthenticationResponse | BrowserSessionResponse;
export type PostAuthenticateApiArg = {
	"X-Auth-Mode"?: "session";
	/** Required when a browser session is already active. */
	"X-CSRF-Token"?: string;
	body: {
		email: string;
		password: string;
	};
};
export type PostLogoutApiResponse = unknown;
export type PostLogoutApiArg = {
	origin?: string;
};
export type PostSendConfirmEmailApiResponse = /** status 200 not confirmed email */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: any;
	}[];
};
export type PostSendConfirmEmailApiArg = {
	body: {
		email: string;
	};
};
export type PostRefreshTokenApiResponse = /** status 200 success */ LegacyAuthenticationResponse;
export type PostRefreshTokenApiArg = void;
export type GetUsersRecoverApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id?: number;
			type?: string;
			email?: string;
			last_name?: string;
			first_name?: string;
			locale?: string;
			sex?: string;
			note?: string;
			email_confirmed?: boolean;
			name?: string;
			last_seen_at?: (string | null) | null;
			is_online?: boolean;
		};
	};
};
export type GetUsersRecoverApiArg = {
	recoverToken?: string;
};
export type PutUsersPasswordApiResponse = /** status 200 success */ {
	email_sent: boolean;
}[];
export type PutUsersPasswordApiArg = {
	body: {
		email: string;
	};
};
export type PostUsersPasswordApiResponse = /** status 200 success */ LegacyPasswordResponse | BrowserSessionResponse;
export type PostUsersPasswordApiArg = {
	"X-Auth-Mode"?: "session";
	/** Required when a browser session is already active. */
	"X-CSRF-Token"?: string;
	body: {
		recover_token: string;
		password: string;
	};
};
export type PutUserLocaleApiResponse = /** status 200 success */ {
	data?: {
		id?: string;
		type?: string;
		attributes?: {
			id?: number;
			type?: string;
			email?: string;
			last_name?: string;
			first_name?: string;
			locale?: string;
			sex?: string;
			note?: string;
			email_confirmed?: boolean;
			name?: string;
			last_seen_at?: (string | null) | null;
			is_online?: boolean;
		};
	};
};
export type PutUserLocaleApiArg = {
	body: {
		locale: string;
	};
};
export type PostUsersGenerateTgApiResponse = /** status 200 success */ {
	code?: number;
};
export type PostUsersGenerateTgApiArg = {
	tenant?: string;
};
export type PostVkConnectApiResponse = /** status 200 creates a provider-scoped token without overwriting another provider */ {
	vk_user_id: string;
};
export type PostVkConnectApiArg = {
	body: {
		code: string;
		state: string;
		code_verifier: string;
		device_id: string;
		redirect_url: string;
	};
};
export type DeleteVkDisconnectApiResponse = /** status 200 admin can disconnect vk for another user */ object;
export type DeleteVkDisconnectApiArg = {
	tenant?: string;
	userId?: number;
};
export type PostVkLoginApiResponse = /** status 200 success */ LegacyAuthenticationResponse | BrowserSessionResponse;
export type PostVkLoginApiArg = {
	"X-Auth-Mode"?: "session";
	/** Required when a browser session is already active. */
	"X-CSRF-Token"?: string;
	body: {
		code: string;
		state: string;
		code_verifier: string;
		device_id: string;
		redirect_url: string;
	};
};
export type GetVkMeApiResponse = /** status 200 vk token not found will return empty object */ {
	vk_user_id: string;
	messages_available: boolean;
	message_link: string;
};
export type GetVkMeApiArg = void;
export type GetWeeklyRecognitionBadgesApiResponse = /** status 200 success */ {
	data: {
		id: number;
		week_start: string;
		week_end: string;
		badge_type: string;
		title: string;
		description: string;
		score: number;
		profile: {
			id: number;
			first_name: string;
			last_name: string;
			full_name: string;
			avatar: string;
		};
		meta_json: object;
	}[];
};
export type GetWeeklyRecognitionBadgesApiArg = {
	tenant?: string;
	/** Employee first name, last name or email (case-insensitive, partial match) */
	search?: string;
	/** Badge definition code, e.g. hidden_hero */
	badgeType?: string;
	/** Include weeks starting on or after the week that contains this date */
	dateFrom?: string;
	/** Include weeks starting on or before this date */
	dateTo?: string;
	page?: number;
	perPage?: number;
};
export type GetWeeklyRecognitionBadgesLatestApiResponse = /** status 200 success */ {
	week_start: string;
	week_end: string;
	badges: {
		badge_type: string;
		title: string;
		description: string;
		score: number;
		profile: {
			id: number;
			first_name: string;
			last_name: string;
			full_name: string;
			avatar: string;
		};
		meta_json: object;
	}[];
};
export type GetWeeklyRecognitionBadgesLatestApiArg = {
	tenant?: string;
};
export type AiThankYouMessage = {
	message: string;
};
export type AiThankYouResponse = {
	data: AiThankYouMessage;
};
export type AiTaskError = {
	error: string[];
};
export type AiQuotaPeriod = {
	period: "daily" | "weekly";
	resets_at: string;
};
export type AiQuotaExceeded = {
	code: "ai_token_limit_exceeded";
	periods: AiQuotaPeriod[];
};
export type AiThankYouRequest = {
	recipient_id?: number | null;
	prompt?: string | null;
};
export type BecomeTenant = {
	id: number;
	name: string;
	active: boolean;
};
export type BecomeResponse = {
	auth_token: string;
	username: string;
	currentTenant: string | null;
	tenants: BecomeTenant[];
};
export type BrowserSessionTenant = {
	id: number;
	name: string;
};
export type BrowserSession = {
	user_id: number;
	email: string;
	tenants: BrowserSessionTenant[];
	csrf_token: string;
};
export type BrowserSessionResponse = {
	data: BrowserSession;
};
export type BecomeError = {
	error: string | null;
	errorText?: string;
};
export type EventAvatarVariant = {
	url: string | null;
};
export type EventAvatar = {
	url: string | null;
	thumb: EventAvatarVariant;
	preview: EventAvatarVariant;
};
export type EventCommentProfile = {
	id: number;
	name: string;
	user_name?: string;
	user_avatar?: EventAvatar;
};
export type EventComment = {
	id: number;
	parent_id?: number | null;
	content: string;
	liked?: boolean;
	likes: number;
	public: boolean;
	user_avatar: EventAvatar;
	profile?: EventCommentProfile;
	user_name: string;
	date_string: string;
	date_string_utc?: string;
};
export type EventLike = {
	id: number;
	profile_id: number;
	created_at?: string;
	likeable_type?: string;
	likeable_id?: number;
};
export type EventImageVariant = {
	url: string;
};
export type EventImage = {
	url: string;
	thumb: EventImageVariant;
};
export type EventOperationProfile = {
	id: number;
	user_name: string;
	user_avatar?: EventAvatar;
	position?: string;
};
export type EventOperation = {
	id: number;
	direction?: number;
	amount?: number;
	deal_type?: string;
	created_at: string;
	created_at_utc?: string;
	to_user_name?: string;
	to_profile?: EventOperationProfile;
};
export type EventAttributes = {
	content: string;
	event_name: string | null;
	extra_content?: string | null;
	id: number;
	date_string: string;
	date_string_utc?: string;
	profile_id: number;
	user_id: number;
	user_name: string;
	last_seen_at: string | null;
	is_online: boolean;
	comments: EventComment[];
	comments_count: number;
	user_avatar: EventAvatar;
	editable?: boolean;
	liked: boolean;
	likes: EventLike[];
	public: boolean;
	is_notify: boolean;
	pinned: boolean;
	pinned_at: string | null;
	pinned_until: string | null;
	position: string;
	images: EventImage[];
	operation?: EventOperation | null;
};
export type Event = {
	id: string;
	type: "event";
	attributes: EventAttributes;
};
export type EventResponse = {
	data: Event;
};
export type ApiError = {
	error: boolean;
	message: string;
	errorText: string;
};
export type HrChatResolvedQuery = {
	/** Short topic of the question, inherited from the previous exchange for follow-ups. */
	focus?: string | null;
	/** Names mentioned in the question. */
	people?: string[];
	/** Department named in the question; narrows the records to its people. */
	department?: string | null;
	/** Circle named in the question; narrows the records to its members. */
	circle?: string | null;
	/** Where the period came from - named in the question, the previous exchange, or the default last month. */
	period_source?: "request" | "inherited" | "default";
	/** True when the requested period was cut to the last 12 months. */
	period_clamped?: boolean;
	/** Human-readable note on how the period was chosen; empty when it was named in the question. */
	explanation?: string;
	[key: string]: any;
};
export type HrChatMetrics = {
	transfers?: number;
	transfer_amount?: number;
	transfers_with_comments?: number;
	senders?: number;
	receivers?: number;
	participants?: number;
	feed_posts?: number;
	comments?: number;
	admin_accruals?: number;
	people?: number;
	[key: string]: any;
};
export type HrChatUsage = {
	prompt_tokens?: number;
	completion_tokens?: number;
	total_tokens?: number;
	calls?: number;
	[key: string]: any;
};
export type HrChatMessage = {
	id: number;
	/** The admin's question as submitted (trimmed). */
	prompt: string;
	/** Markdown reply; null until the message is ready. */
	reply: string | null;
	/** too_broad means the period held too many records and the reply asks to narrow the question. */
	reply_kind: "answer" | "too_broad";
	status: "pending" | "ready" | "failed";
	/** First day of the period the reply covers; null until resolved. */
	period_from: string | null;
	period_to: string | null;
	resolved_query: HrChatResolvedQuery;
	metrics: HrChatMetrics;
	usage: HrChatUsage;
	/** Current step of the background job while pending; null once ready or failed. */
	progress_step: ("understanding" | "collecting" | "analyzing" | "writing") | null;
	/** Current batch while analyzing records; null otherwise. */
	progress_current: number | null;
	/** Total batches while analyzing records; null otherwise. */
	progress_total: number | null;
	started_at: string | null;
	/** Last time the background job reported progress. */
	heartbeat_at: string | null;
	error_message: string | null;
	created_at: string;
};
export type HrChat = {
	id: number;
	title: string;
	last_message_at: string;
	messages: HrChatMessage[];
};
export type HrChatListItem = {
	id: number;
	/** First question of the chat, squished and cut to 80 characters. */
	title: string;
	last_message_at: string;
	/** True while a reply in this chat is still being generated. */
	has_pending: boolean;
};
export type InvitationActivationStatus = {
	can_activate: boolean;
};
export type InvitationLinkError = {
	error: string[];
};
export type InvitationActivationRequest = {
	token: string;
	/** At least 8 characters and at most 72 UTF-8 bytes. */
	password: string;
};
export type InvitationLink = {
	link: string;
};
export type InvitationReference = {
	id: number;
};
export type TenantPlugin = {
	id: number;
	name: string;
	active?: boolean;
	default_state?: boolean | null;
	settings?:
		| {
				id: number;
				name: string;
				value: string | null;
				notes?: string | null;
		  }[]
		| null;
};
export type ProfileNotification = {
	name: string;
	tenant_plugin_id: number;
	active: boolean;
	disabled: boolean;
};
export type PluginErrors = {
	error: string[];
};
export type CurrentProfilePermissions = {
	/** Whether the current user is a platform system administrator and can become another user. */
	system_admin: boolean;
};
export type SystemNotification = {
	id: number;
	kind: "donuts_received" | "coins_received" | "comment_reply" | "new_comment" | "request_status_changed" | "post_like" | "weekly_reward";
	message: string;
	path: string | null;
	read_at: string | null;
	created_at: string;
};
export type SystemNotificationFeed = {
	data: SystemNotification[];
	unread_count: number;
	next_before_id: number | null;
};
export type LegacyConfirmEmailResponse = {
	auth_token: string;
};
export type ConfirmEmailFailureResponse = {
	error: boolean;
	message: string;
	errorText: string;
	result: object[] | null;
};
export type LegacyAuthenticationTenantLogoVariant = {
	url: string | null;
};
export type LegacyAuthenticationTenantLogo = {
	url?: string | null;
	thumb?: LegacyAuthenticationTenantLogoVariant;
};
export type LegacyAuthenticationTenant = {
	id: number;
	name: string;
	caption?: string | null;
	active: boolean;
	created_at: string;
	updated_at: string;
	domain: string;
	demo: boolean;
	logo?: LegacyAuthenticationTenantLogo;
	welcome_points: number;
	welcome_donuts: number;
	email_notification: boolean;
	birthday_donuts: number;
	birthday_points: number;
	birthday_message?: string;
	join_to_project_donuts: number;
	join_to_company_donuts: number;
	join_to_project_points: number;
	join_to_company_points: number;
	use_departments: boolean;
	test?: boolean;
};
export type LegacyAuthenticationResponse = {
	tenants: LegacyAuthenticationTenant[];
	auth_token: string;
	username?: string | null;
	currentTenant?: string | null;
};
export type AuthenticationErrorResponse = {
	error: boolean;
	message: string;
	errorText: string;
};
export type AuthenticationUnauthorizedResponse = {
	error: string;
	errorText: string;
};
export type LegacyPasswordResponse = {
	auth_token: string;
	tenants: LegacyAuthenticationTenant[];
	email: string;
};
export type VkLoginValidationErrorResponse = {
	error: string[];
};
export type VkLoginErrorResponse = {
	error: boolean;
	message: string;
};
export const {
	useGetAccountOperationsHistoryQuery,
	useGetAccountOperationsSummaryQuery,
	usePostAccountOperationsMutation,
	useGetAccountOperationsQuery,
	usePostAccountOperationsTransferMutation,
	usePostAccountOperationsShareAllMutation,
	useGetAccountsByIdQuery,
	usePostAdminDepositMutation,
	usePostAiThankYouMessagesMutation,
	usePostBecomeMutation,
	useGetSessionQuery,
	useDeleteSessionMutation,
	usePostSessionMigrateMutation,
	useGetCirclesQuery,
	usePostCirclesMutation,
	useGetCirclesByIdQuery,
	usePatchCirclesByIdMutation,
	useDeleteCirclesByIdMutation,
	usePostClientRequestsMutation,
	useGetDonutsQuery,
	usePostDonutsMutation,
	useGetDonutsByIdQuery,
	usePutDonutsByIdMutation,
	useGetEventsQuery,
	useGetEventsPinnedQuery,
	useGetEventsByIdQuery,
	usePutEventsByIdMutation,
	usePostEventsByIdLikeMutation,
	usePostEventsByIdCommentsMutation,
	usePostHrChatsByHrChatIdMessagesMutation,
	usePostHrChatsMutation,
	useGetHrChatsQuery,
	useGetHrChatsByIdQuery,
	useDeleteHrChatsByIdMutation,
	useGetInvitationsActivationQuery,
	usePostInvitationsActivationMutation,
	usePostInvitationsByIdCloseMutation,
	useGetInvitationsQuery,
	usePostInvitationsMutation,
	usePostInvitationsByIdAcceptMutation,
	usePostInvitationsByIdDeclineMutation,
	useGetInvitationsByIdLinkQuery,
	useGetInvitationsResolveQuery,
	useGetInvitationsMyQuery,
	useGetParticipationCurrentWeekQuery,
	useGetParticipationWeeklyRecognitionCurrentQuery,
	usePostParticipationFeedReadMutation,
	useGetPluginsQuery,
	usePostPluginsByIdActivateMutation,
	usePostPluginsByIdDeactivateMutation,
	usePatchPluginsByIdMutation,
	useGetProfileNotificationsQuery,
	usePostProfileNotificationsByIdActivateMutation,
	usePostProfileNotificationsByIdDeactivateMutation,
	useGetProfilesByProfileIdProfilePicturesQuery,
	usePostProfilesByProfileIdProfilePicturesMutation,
	useGetProfilePicturesByIdQuery,
	useDeleteProfilePicturesByIdMutation,
	usePostProfilePicturesByIdLikeMutation,
	useGetProfilePicturesByIdImageAndVersionQuery,
	usePostProfilePicturesByProfilePictureIdCommentsMutation,
	useGetProfileQuery,
	useGetProfilesByIdQuery,
	usePutProfilesByIdMutation,
	usePostProfilesByIdSetActivityMutation,
	useGetProfilesQuery,
	useGetReportsProfilesQuery,
	useGetRequestsQuery,
	usePostRequestsMutation,
	usePostRequestsActivateMutation,
	usePostRequestsRefundMutation,
	usePostRequestsRollbackMutation,
	usePostRequestsCloseMutation,
	useGetRequestsLegacyQuery,
	useGetRequestsMetricsQuery,
	useGetRequestsExportQuery,
	useGetDonutsSchedulersQuery,
	usePostDonutsSchedulersMutation,
	useGetDonutsSchedulersByIdQuery,
	usePatchDonutsSchedulersByIdMutation,
	useDeleteDonutsSchedulersByIdMutation,
	useGetStatusQuery,
	useGetSystemNotificationsQuery,
	useGetSystemNotificationsUnreadQuery,
	usePatchSystemNotificationsReadAllMutation,
	usePatchSystemNotificationsByIdReadMutation,
	useGetTelegramChatQuery,
	usePostTenantPluginsMutation,
	usePatchTenantPluginsByIdMutation,
	usePostTenantsByTenantNameJoinMutation,
	useGetTenantCurrentQuery,
	usePutTenantCurrentMutation,
	useGetTenantsAccessibleQuery,
	useGetTenantsQuery,
	useGetTiesQuery,
	usePostUserActivityHeartbeatMutation,
	usePostAvatarsMutation,
	usePostUsersSetNewEmailMutation,
	usePostRegisterMutation,
	usePostConfirmEmailMutation,
	useGetConfirmEmailQuery,
	usePostDemoAuthenticateMutation,
	usePostAuthenticateMutation,
	usePostLogoutMutation,
	usePostSendConfirmEmailMutation,
	usePostRefreshTokenMutation,
	useGetUsersRecoverQuery,
	usePutUsersPasswordMutation,
	usePostUsersPasswordMutation,
	usePutUserLocaleMutation,
	usePostUsersGenerateTgMutation,
	usePostVkConnectMutation,
	useDeleteVkDisconnectMutation,
	usePostVkLoginMutation,
	useGetVkMeQuery,
	useGetWeeklyRecognitionBadgesQuery,
	useGetWeeklyRecognitionBadgesLatestQuery,
} = injectedRtkApi;

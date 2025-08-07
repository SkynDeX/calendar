package com.office.calendar.config;

import com.office.calendar.member.MemberSigninInterceptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${calendar.image.upload.resource.locations}")
    private String calendarImageUploadResourceLocations;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {

        registry.addResourceHandler("/planUploadImg/**")
                .addResourceLocations(calendarImageUploadResourceLocations);
    }


    //    final private MemberSigninInterceptor memberSigninInterceptor;
//
//    @Autowired
//    public WebConfig(MemberSigninInterceptor memberSigninInterceptor) {
//        this.memberSigninInterceptor = memberSigninInterceptor;
//    }
//
//    @Override
//    public void addInterceptors(InterceptorRegistry registry) {
//        registry.addInterceptor(memberSigninInterceptor)
//                .addPathPatterns("/member/modify");
//
////        registry.addInterceptor(memberSigninInterceptor)
////                .addPathPatterns("/member/**")
////                .excludePathPatterns(
////                        "/member/signup",
////                        "/member/signup_confirm",
////                        "/member/signin",
////                        "/member/signup_confirm"
////                );
//    }
}
